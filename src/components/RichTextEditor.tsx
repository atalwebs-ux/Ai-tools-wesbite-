"use client";

import { useMemo, useRef, useState } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import {
  AutoImage,
  BlockQuote,
  Bold,
  ClassicEditor,
  Code,
  CodeBlock,
  Essentials,
  GeneralHtmlSupport,
  Heading,
  HorizontalLine,
  Image,
  ImageCaption,
  ImageInsert,
  ImageInsertViaUrl,
  ImageResize,
  ImageStyle,
  ImageToolbar,
  ImageUpload,
  Italic,
  Link,
  List,
  Paragraph,
  Strikethrough,
  Table,
  TableToolbar,
  Underline,
  type Editor,
  type EditorConfig,
  type FileLoader,
} from "ckeditor5";
import "ckeditor5/ckeditor5.css";
import { createCtaStripPlugin } from "./ckeditor/CtaStripPlugin";
import { CtaStripModal } from "./ckeditor/CtaStripModal";
import { DEFAULT_CTA_DATA, type CtaStripData } from "./ckeditor/CtaStripTypes";

type Props = {
  value: string;
  onChange: (html: string) => void;
};

function CustomUploadAdapterPlugin(editor: Editor) {
  const fileRepo = editor.plugins.get("FileRepository");
  fileRepo.createUploadAdapter = (loader: FileLoader) => ({
    upload: async () => {
      const file = await loader.file;
      if (!file) throw new Error("No file selected");
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const json = (await res.json()) as {
        ok?: boolean;
        url?: string;
        error?: string;
      };
      if (!res.ok || !json.ok || !json.url) {
        throw new Error(json.error || "Image upload failed");
      }
      return { default: json.url };
    },
    abort: () => {},
  });
}

export default function RichTextEditor({ value, onChange }: Props) {
  const editorRef = useRef<Editor | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [isEditingCta, setIsEditingCta] = useState(false);
  const [modalData, setModalData] = useState<CtaStripData>(DEFAULT_CTA_DATA);

  const editorConfig = useMemo<EditorConfig>(() => {
    const CtaStripPlugin = createCtaStripPlugin((editor, payload) => {
      editorRef.current = editor;
      setIsEditingCta(payload.isEditing);
      setModalData(payload.data);
      setModalOpen(true);
    });

    return {
      licenseKey: "GPL",
      extraPlugins: [CustomUploadAdapterPlugin, CtaStripPlugin],
      plugins: [
        Essentials,
        Paragraph,
        Heading,
        Bold,
        Italic,
        Underline,
        Strikethrough,
        Code,
        Link,
        List,
        BlockQuote,
        Table,
        TableToolbar,
        CodeBlock,
        HorizontalLine,
        Image,
        ImageCaption,
        ImageResize,
        ImageStyle,
        ImageToolbar,
        ImageUpload,
        ImageInsert,
        ImageInsertViaUrl,
        AutoImage,
        GeneralHtmlSupport,
      ],
      toolbar: [
        "heading",
        "|",
        "bold",
        "italic",
        "underline",
        "strikethrough",
        "code",
        "|",
        "link",
        "uploadImage",
        "insertImage",
        "insertTable",
        "insertCtaStrip",
        "bulletedList",
        "numberedList",
        "|",
        "blockQuote",
        "codeBlock",
        "horizontalLine",
        "|",
        "undo",
        "redo",
      ],
      htmlSupport: {
        allow: [
          {
            name: /.*/,
            attributes: true,
            classes: true,
            styles: true,
          },
        ],
      },
      heading: {
        options: [
          {
            model: "paragraph",
            title: "Paragraph",
            class: "ck-heading_paragraph",
          },
          {
            model: "heading2",
            view: "h2",
            title: "Heading 2",
            class: "ck-heading_heading2",
          },
          {
            model: "heading3",
            view: "h3",
            title: "Heading 3",
            class: "ck-heading_heading3",
          },
          {
            model: "heading4",
            view: "h4",
            title: "Heading 4",
            class: "ck-heading_heading4",
          },
        ],
      },
      image: {
        toolbar: [
          "imageTextAlternative",
          "toggleImageCaption",
          "imageStyle:inline",
          "imageStyle:block",
          "imageStyle:side",
        ],
      },
      table: {
        contentToolbar: ["tableColumn", "tableRow", "mergeTableCells"],
      },
    };
  }, []);

  return (
    <div className="ckeditor-wrap [&_.ck-editor__editable]:min-h-[340px] [&_.ck-editor__editable]:bg-white [&_.ck-editor__editable]:text-sm [&_.ck-editor__editable]:leading-7 [&_.ck-editor__editable]:text-charcoal">
      <CKEditor
        editor={ClassicEditor}
        data={value}
        config={editorConfig}
        onReady={(editor) => {
          editorRef.current = editor;
        }}
        onChange={(_event, editor) => {
          onChange(editor.getData());
        }}
      />

      <CtaStripModal
        open={modalOpen}
        isEditing={isEditingCta}
        initialData={modalData}
        onClose={() => setModalOpen(false)}
        onSave={(data) => {
          editorRef.current?.execute("insertCtaStrip", data);
          editorRef.current?.editing.view.focus();
        }}
      />
    </div>
  );
}
