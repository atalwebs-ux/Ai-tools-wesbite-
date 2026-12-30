import { Plugin, toWidget } from "ckeditor5";
import {
  CTA_ELEMENT_NAME,
  DEFAULT_CTA_DATA,
  sanitizeCtaUrl,
} from "./CtaStripTypes";
import { InsertCtaStripCommand } from "./InsertCtaStripCommand";

export class CtaStripEditing extends Plugin {
  public static get pluginName() {
    return "CtaStripEditing" as const;
  }

  public init(): void {
    this.defineSchema();
    this.defineConverters();

    this.editor.commands.add(
      "insertCtaStrip",
      new InsertCtaStripCommand(this.editor)
    );
  }

  private defineSchema(): void {
    const schema = this.editor.model.schema;
    schema.register(CTA_ELEMENT_NAME, {
      inheritAllFrom: "$blockObject",
      allowAttributes: [
        "ctaTitle",
        "ctaDescription",
        "ctaButtonText",
        "ctaButtonUrl",
        "ctaNewTab",
      ],
    });
  }

  private defineConverters(): void {
    const conversion = this.editor.conversion;

    // Upcast: <div class="aitoolsnest-cta-strip"> or <section class="aitoolsnest-cta-strip">
    conversion.for("upcast").elementToElement({
      view: {
        name: /^(div|section)$/,
        classes: "aitoolsnest-cta-strip",
      },
      converterPriority: "high",
      model: (viewElement, { writer }) => {
        let title = DEFAULT_CTA_DATA.ctaTitle;
        let description = "";
        let buttonText = DEFAULT_CTA_DATA.ctaButtonText;
        let buttonUrl = DEFAULT_CTA_DATA.ctaButtonUrl;
        let newTab = false;

        const walk = (node: unknown) => {
          if (!node || typeof node !== "object") return;
          const el = node as {
            is?: (t: string) => boolean;
            hasClass?: (c: string) => boolean;
            getAttribute?: (k: string) => string | undefined;
            getChildren?: () => Iterable<unknown>;
            data?: string;
          };
          if (el.is?.("element")) {
            const getText = (n: unknown): string => {
              if (!n || typeof n !== "object") return "";
              const obj = n as {
                is?: (t: string) => boolean;
                data?: string;
                getChildren?: () => Iterable<unknown>;
              };
              if (obj.is?.("$text")) return obj.data || "";
              let acc = "";
              if (obj.getChildren) {
                for (const c of obj.getChildren()) acc += getText(c);
              }
              return acc;
            };

            if (el.hasClass?.("aitoolsnest-cta-title")) {
              title = getText(el).trim() || title;
            } else if (el.hasClass?.("aitoolsnest-cta-description")) {
              description = getText(el).trim();
            } else if (el.hasClass?.("aitoolsnest-cta-button")) {
              buttonText = getText(el).trim() || buttonText;
              buttonUrl = sanitizeCtaUrl(el.getAttribute?.("href") || "");
              newTab = el.getAttribute?.("target") === "_blank";
            }
          }
          if (el.getChildren) {
            for (const child of el.getChildren()) walk(child);
          }
        };

        walk(viewElement);

        return writer.createElement(CTA_ELEMENT_NAME, {
          ctaTitle: title,
          ctaDescription: description,
          ctaButtonText: buttonText,
          ctaButtonUrl: buttonUrl,
          ctaNewTab: newTab,
        });
      },
    });

    // Data Downcast: clean semantic HTML (uses <div class="aitoolsnest-cta-title"> so TOC ignores it)
    conversion.for("dataDowncast").elementToElement({
      model: CTA_ELEMENT_NAME,
      view: (modelElement, { writer }) => {
        const title = String(
          modelElement.getAttribute("ctaTitle") || DEFAULT_CTA_DATA.ctaTitle
        );
        const description = String(
          modelElement.getAttribute("ctaDescription") || ""
        );
        const buttonText = String(
          modelElement.getAttribute("ctaButtonText") ||
            DEFAULT_CTA_DATA.ctaButtonText
        );
        const buttonUrl = sanitizeCtaUrl(
          String(
            modelElement.getAttribute("ctaButtonUrl") ||
              DEFAULT_CTA_DATA.ctaButtonUrl
          )
        );
        const newTab = Boolean(modelElement.getAttribute("ctaNewTab"));

        const container = writer.createContainerElement("div", {
          class: "aitoolsnest-cta-strip",
        });
        const content = writer.createContainerElement("div", {
          class: "aitoolsnest-cta-content",
        });
        const titleEl = writer.createContainerElement("div", {
          class: "aitoolsnest-cta-title",
        });
        writer.insert(
          writer.createPositionAt(titleEl, 0),
          writer.createText(title)
        );
        writer.insert(writer.createPositionAt(content, 0), titleEl);

        if (description.trim()) {
          const descEl = writer.createContainerElement("p", {
            class: "aitoolsnest-cta-description",
          });
          writer.insert(
            writer.createPositionAt(descEl, 0),
            writer.createText(description)
          );
          writer.insert(writer.createPositionAt(content, "end"), descEl);
        }

        const btnAttrs: Record<string, string> = {
          class: "aitoolsnest-cta-button",
          href: buttonUrl,
        };
        if (newTab) {
          btnAttrs.target = "_blank";
          btnAttrs.rel = "noopener noreferrer";
        }
        const btnEl = writer.createContainerElement("a", btnAttrs);
        writer.insert(
          writer.createPositionAt(btnEl, 0),
          writer.createText(buttonText)
        );

        writer.insert(writer.createPositionAt(container, 0), content);
        writer.insert(writer.createPositionAt(container, "end"), btnEl);
        return container;
      },
    });

    // Editing Downcast: interactive CKEditor widget preview
    conversion.for("editingDowncast").elementToElement({
      model: {
        name: CTA_ELEMENT_NAME,
        attributes: [
          "ctaTitle",
          "ctaDescription",
          "ctaButtonText",
          "ctaButtonUrl",
          "ctaNewTab",
        ],
      },
      view: (modelElement, { writer }) => {
        const title = String(
          modelElement.getAttribute("ctaTitle") || DEFAULT_CTA_DATA.ctaTitle
        );
        const description = String(
          modelElement.getAttribute("ctaDescription") || ""
        );
        const buttonText = String(
          modelElement.getAttribute("ctaButtonText") ||
            DEFAULT_CTA_DATA.ctaButtonText
        );

        const widgetEl = writer.createContainerElement("div", {
          class: "aitoolsnest-cta-strip aitoolsnest-cta-widget",
        });

        const rawHtml = writer.createRawElement(
          "div",
          { class: "aitoolsnest-cta-widget-inner" },
          (domElement) => {
            domElement.innerHTML = "";
            const content = document.createElement("div");
            content.className = "aitoolsnest-cta-content";

            const badge = document.createElement("span");
            badge.className = "aitoolsnest-cta-badge";
            badge.textContent = "CTA Strip · Double-click to edit";
            content.appendChild(badge);

            const titleDiv = document.createElement("div");
            titleDiv.className = "aitoolsnest-cta-title";
            titleDiv.textContent = title;
            content.appendChild(titleDiv);

            if (description.trim()) {
              const descP = document.createElement("p");
              descP.className = "aitoolsnest-cta-description";
              descP.textContent = description;
              content.appendChild(descP);
            }

            const btnSpan = document.createElement("span");
            btnSpan.className = "aitoolsnest-cta-button";
            btnSpan.textContent = buttonText;

            domElement.appendChild(content);
            domElement.appendChild(btnSpan);
          }
        );

        writer.insert(writer.createPositionAt(widgetEl, 0), rawHtml);
        return toWidget(widgetEl, writer, {
          label: "CTA Strip widget",
        });
      },
    });
  }
}
