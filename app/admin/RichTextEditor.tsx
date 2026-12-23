"use client";

import TextAlign from "@tiptap/extension-text-align";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

type RichTextEditorProps = {
  initialContent: string;
  onChange: (html: string) => void;
};

type Tool = {
  label: string;
  title: string;
  isActive?: (editor: Editor) => boolean;
  isDisabled?: (editor: Editor) => boolean;
  run: (editor: Editor) => void;
};

function editLink(editor: Editor) {
  const current = (editor.getAttributes("link").href as string | undefined) ?? "";
  const input = window.prompt("Địa chỉ liên kết (để trống để gỡ liên kết):", current);
  if (input === null) return;

  const url = input.trim();
  const chain = editor.chain().focus().extendMarkRange("link");

  if (!url) {
    chain.unsetLink().run();
    return;
  }

  const href = /^(https?:|mailto:|tel:)/i.test(url) ? url : `https://${url}`;

  if (editor.state.selection.empty && !current) {
    chain.insertContent({ type: "text", text: url, marks: [{ type: "link", attrs: { href } }] }).run();
    return;
  }

  chain.setLink({ href }).run();
}

const align = (value: "left" | "center" | "right" | "justify", label: string, title: string): Tool => ({
  label,
  title,
  isActive: (editor) => editor.isActive({ textAlign: value }),
  run: (editor) => editor.chain().focus().setTextAlign(value).run(),
});

const toolGroups: Tool[][] = [
  [
    {
      label: "↶",
      title: "Hoàn tác (Ctrl+Z)",
      isDisabled: (editor) => !editor.can().undo(),
      run: (editor) => editor.chain().focus().undo().run(),
    },
    {
      label: "↷",
      title: "Làm lại (Ctrl+Y)",
      isDisabled: (editor) => !editor.can().redo(),
      run: (editor) => editor.chain().focus().redo().run(),
    },
  ],
  [
    {
      label: "Đoạn văn",
      title: "Đoạn văn thường",
      isActive: (editor) => editor.isActive("paragraph"),
      run: (editor) => editor.chain().focus().setParagraph().run(),
    },
    {
      label: "Tiêu đề lớn",
      title: "Tiêu đề lớn",
      isActive: (editor) => editor.isActive("heading", { level: 2 }),
      run: (editor) => editor.chain().focus().toggleHeading({ level: 2 }).run(),
    },
    {
      label: "Tiêu đề nhỏ",
      title: "Tiêu đề nhỏ",
      isActive: (editor) => editor.isActive("heading", { level: 3 }),
      run: (editor) => editor.chain().focus().toggleHeading({ level: 3 }).run(),
    },
  ],
  [
    {
      label: "B",
      title: "In đậm (Ctrl+B)",
      isActive: (editor) => editor.isActive("bold"),
      run: (editor) => editor.chain().focus().toggleBold().run(),
    },
    {
      label: "I",
      title: "In nghiêng (Ctrl+I)",
      isActive: (editor) => editor.isActive("italic"),
      run: (editor) => editor.chain().focus().toggleItalic().run(),
    },
    {
      label: "U",
      title: "Gạch chân (Ctrl+U)",
      isActive: (editor) => editor.isActive("underline"),
      run: (editor) => editor.chain().focus().toggleUnderline().run(),
    },
    {
      label: "S",
      title: "Gạch ngang",
      isActive: (editor) => editor.isActive("strike"),
      run: (editor) => editor.chain().focus().toggleStrike().run(),
    },
  ],
  [
    {
      label: "• Danh sách",
      title: "Danh sách dấu chấm",
      isActive: (editor) => editor.isActive("bulletList"),
      run: (editor) => editor.chain().focus().toggleBulletList().run(),
    },
    {
      label: "1. Danh sách",
      title: "Danh sách đánh số",
      isActive: (editor) => editor.isActive("orderedList"),
      run: (editor) => editor.chain().focus().toggleOrderedList().run(),
    },
    {
      label: "Trích dẫn",
      title: "Khối trích dẫn",
      isActive: (editor) => editor.isActive("blockquote"),
      run: (editor) => editor.chain().focus().toggleBlockquote().run(),
    },
    {
      label: "Đường kẻ",
      title: "Chèn đường kẻ ngang",
      run: (editor) => editor.chain().focus().setHorizontalRule().run(),
    },
  ],
  [
    align("left", "Trái", "Căn trái"),
    align("center", "Giữa", "Căn giữa"),
    align("right", "Phải", "Căn phải"),
    align("justify", "Đều", "Căn đều hai bên"),
  ],
  [
    { label: "Liên kết", title: "Chèn hoặc sửa liên kết", isActive: (editor) => editor.isActive("link"), run: editLink },
    {
      label: "Xóa định dạng",
      title: "Xóa định dạng",
      run: (editor) => editor.chain().focus().unsetAllMarks().clearNodes().unsetTextAlign().run(),
    },
  ],
];

export default function RichTextEditor({ initialContent, onChange }: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        code: false,
        codeBlock: false,
        link: { openOnClick: false },
      }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
    ],
    content: initialContent,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "rich-text min-h-96 px-5 py-4 outline-none",
        "aria-label": "Nội dung trang chính sách",
      },
    },
    onUpdate: ({ editor: current }) => onChange(current.getHTML()),
  });

  if (!editor) {
    return <p className="p-5 text-sm">Đang mở trình soạn thảo...</p>;
  }

  return (
    <div>
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}

// Tách riêng để useEditorState luôn nhận được trình soạn thảo đã tạo xong;
// gọi nó khi editor còn null thì trạng thái không bao giờ được cập nhật.
function Toolbar({ editor }: { editor: Editor }) {
  // Cập nhật trạng thái nút mỗi khi con trỏ hoặc nội dung thay đổi.
  const states = useEditorState({
    editor,
    selector: ({ editor: current }) =>
      toolGroups.flat().map((tool) => ({
        active: tool.isActive?.(current) ?? false,
        disabled: tool.isDisabled?.(current) ?? false,
      })),
  });

  const tools = toolGroups.flat();

  return (
    <div
      role="toolbar"
      aria-label="Công cụ soạn thảo"
      className="sticky top-0 z-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-[#17231d]/10 bg-[#f8faf5] px-3 py-3 dark:border-white/10 dark:bg-[#101713]"
    >
      {toolGroups.map((group) => (
        <div key={group[0].title} className="flex flex-wrap gap-1">
          {group.map((tool) => {
            const state = states[tools.indexOf(tool)];

            return (
              <button
                key={tool.title}
                type="button"
                title={tool.title}
                aria-label={tool.title}
                aria-pressed={tool.isActive ? state.active : undefined}
                disabled={state.disabled}
                // Giữ vùng chữ đang chọn khi bấm nút.
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => tool.run(editor)}
                className={`min-w-9 rounded-lg px-2.5 py-1.5 text-sm font-semibold transition disabled:opacity-35 ${
                  state.active ? "bg-[#2f6f4e] text-white" : "hover:bg-[#e8efe6] dark:hover:bg-white/10"
                }`}
              >
                {tool.label}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
