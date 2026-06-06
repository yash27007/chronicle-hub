"use client";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

interface Props { content: string; onChange: (html: string) => void; }

export function TipTapEditor({ content, onChange }: Props) {
  const editor = useEditor({
    extensions: [StarterKit],
    content,
    onUpdate({ editor }) { onChange(editor.getHTML()); },
    editorProps: {
      attributes: {
        class: "min-h-[400px] focus:outline-none font-serif text-xl leading-relaxed px-0 py-4",
      },
    },
  });

  if (!editor) return null;

  return (
    <div>
      <div className="flex gap-1 mb-2 flex-wrap">
        {[
          { label: "B", cmd: () => editor.chain().focus().toggleBold().run(), active: editor.isActive("bold") },
          { label: "I", cmd: () => editor.chain().focus().toggleItalic().run(), active: editor.isActive("italic") },
          { label: "S", cmd: () => editor.chain().focus().toggleStrike().run(), active: editor.isActive("strike") },
          { label: "H2", cmd: () => editor.chain().focus().toggleHeading({ level: 2 }).run(), active: editor.isActive("heading", { level: 2 }) },
          { label: "H3", cmd: () => editor.chain().focus().toggleHeading({ level: 3 }).run(), active: editor.isActive("heading", { level: 3 }) },
          { label: "• List", cmd: () => editor.chain().focus().toggleBulletList().run(), active: editor.isActive("bulletList") },
          { label: "1. List", cmd: () => editor.chain().focus().toggleOrderedList().run(), active: editor.isActive("orderedList") },
          { label: "Quote", cmd: () => editor.chain().focus().toggleBlockquote().run(), active: editor.isActive("blockquote") },
          { label: "Code", cmd: () => editor.chain().focus().toggleCodeBlock().run(), active: editor.isActive("codeBlock") },
        ].map(({ label, cmd, active }) => (
          <button
            key={label}
            type="button"
            onClick={cmd}
            className={`px-2.5 py-1 text-xs rounded font-mono border transition-colors ${
              active ? "bg-foreground text-background border-foreground" : "border-border hover:border-foreground text-muted-foreground hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="border-t border-border">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
