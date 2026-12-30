import {
  ButtonView,
  Plugin,
  Widget,
  WidgetToolbarRepository,
  type Editor,
} from "ckeditor5";
import { CtaStripEditing } from "./CtaStripEditing";
import {
  CTA_ELEMENT_NAME,
  DEFAULT_CTA_DATA,
  type CtaStripData,
} from "./CtaStripTypes";

const MEGAPHONE_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>';

const EDIT_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>';

const TRASH_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>';

export function getSelectedCtaData(editor: Editor): {
  isEditing: boolean;
  data: CtaStripData;
} {
  const selected = editor.model.document.selection.getSelectedElement();
  if (selected && selected.is("element", CTA_ELEMENT_NAME)) {
    return {
      isEditing: true,
      data: {
        ctaTitle: String(
          selected.getAttribute("ctaTitle") || DEFAULT_CTA_DATA.ctaTitle
        ),
        ctaDescription: String(selected.getAttribute("ctaDescription") || ""),
        ctaButtonText: String(
          selected.getAttribute("ctaButtonText") ||
            DEFAULT_CTA_DATA.ctaButtonText
        ),
        ctaButtonUrl: String(
          selected.getAttribute("ctaButtonUrl") || DEFAULT_CTA_DATA.ctaButtonUrl
        ),
        ctaNewTab: Boolean(selected.getAttribute("ctaNewTab")),
      },
    };
  }
  return { isEditing: false, data: { ...DEFAULT_CTA_DATA } };
}

export function createCtaStripPlugin(
  onOpenModal: (editor: Editor, payload: { isEditing: boolean; data: CtaStripData }) => void
) {
  return class CtaStripPlugin extends Plugin {
    public static get requires() {
      return [Widget, WidgetToolbarRepository, CtaStripEditing] as const;
    }

    public static get pluginName() {
      return "CtaStripPlugin" as const;
    }

    public init(): void {
      const editor = this.editor;

      editor.ui.componentFactory.add("insertCtaStrip", (locale) => {
        const view = new ButtonView(locale);
        view.set({
          label: "Insert CTA",
          tooltip: true,
          withText: true,
          icon: MEGAPHONE_SVG,
        });

        const cmd = editor.commands.get("insertCtaStrip");
        if (cmd) {
          view.bind("isEnabled").to(cmd, "isEnabled");
        }

        view.on("execute", () => {
          onOpenModal(editor, getSelectedCtaData(editor));
        });

        return view;
      });

      editor.ui.componentFactory.add("editCtaStrip", (locale) => {
        const view = new ButtonView(locale);
        view.set({
          label: "Edit CTA",
          tooltip: true,
          withText: true,
          icon: EDIT_SVG,
        });
        view.on("execute", () => {
          onOpenModal(editor, getSelectedCtaData(editor));
        });
        return view;
      });

      editor.ui.componentFactory.add("removeCtaStrip", (locale) => {
        const view = new ButtonView(locale);
        view.set({
          label: "Remove CTA",
          tooltip: true,
          icon: TRASH_SVG,
        });
        view.on("execute", () => {
          const selected = editor.model.document.selection.getSelectedElement();
          if (selected && selected.is("element", CTA_ELEMENT_NAME)) {
            editor.model.change((writer) => {
              writer.remove(selected);
            });
          }
        });
        return view;
      });

      // Double-click on widget opens edit modal
      this.listenTo(editor.editing.view.document, "dblclick", () => {
        const payload = getSelectedCtaData(editor);
        if (payload.isEditing) {
          onOpenModal(editor, payload);
        }
      });
    }

    public afterInit(): void {
      const editor = this.editor;
      const widgetToolbarRepository = editor.plugins.get(
        WidgetToolbarRepository
      );
      widgetToolbarRepository.register("ctaStrip", {
        ariaLabel: "CTA Strip toolbar",
        items: ["editCtaStrip", "removeCtaStrip"],
        getRelatedElement: (selection) => {
          const viewEl = selection.getSelectedElement();
          if (
            viewEl &&
            viewEl.hasClass("aitoolsnest-cta-widget")
          ) {
            return viewEl;
          }
          return null;
        },
      });
    }
  };
}
