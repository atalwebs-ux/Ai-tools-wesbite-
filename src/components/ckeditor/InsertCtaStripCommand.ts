import { Command } from "ckeditor5";
import {
  CTA_ELEMENT_NAME,
  clampText,
  sanitizeCtaUrl,
  type CtaStripData,
} from "./CtaStripTypes";

export class InsertCtaStripCommand extends Command {
  public override refresh(): void {
    const model = this.editor.model;
    const selection = model.document.selection;
    const selectedElement = selection.getSelectedElement();

    if (selectedElement && selectedElement.is("element", CTA_ELEMENT_NAME)) {
      this.isEnabled = true;
      return;
    }

    const allowedIn = model.schema.findAllowedParent(
      selection.getFirstPosition()!,
      CTA_ELEMENT_NAME
    );
    this.isEnabled = allowedIn !== null;
  }

  public override execute(data: CtaStripData): void {
    const model = this.editor.model;
    const attrs = {
      ctaTitle: clampText(data.ctaTitle, 100) || "Explore AI Tools",
      ctaDescription: clampText(data.ctaDescription, 260),
      ctaButtonText: clampText(data.ctaButtonText, 45) || "Learn More",
      ctaButtonUrl: sanitizeCtaUrl(data.ctaButtonUrl),
      ctaNewTab: Boolean(data.ctaNewTab),
    };

    model.change((writer) => {
      const selected = model.document.selection.getSelectedElement();
      if (selected && selected.is("element", CTA_ELEMENT_NAME)) {
        writer.setAttributes(attrs, selected);
        return;
      }

      const ctaElement = writer.createElement(CTA_ELEMENT_NAME, attrs);
      model.insertObject(ctaElement, null, null, { setSelection: "on" });
    });
  }
}
