'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import TextAlign from '@tiptap/extension-text-align';
import Highlight from '@tiptap/extension-highlight';
import Placeholder from '@tiptap/extension-placeholder';
import { Table } from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { mediaService } from '@/services/media.service';
import { mediaUrlFromUploadResponse } from '@/lib/media-url';
import { toast } from 'sonner';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Code,
  Heading1,
  Heading2,
  Heading3,
  Highlighter,
  ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo,
  Strikethrough,
  Table as TableIcon,
  Underline as UnderlineIcon,
  Undo,
  Loader2,
  Eraser,
} from 'lucide-react';

const HIGHLIGHT_COLORS = [
  { label: 'Yellow', color: '#fef08a' },
  { label: 'Green', color: '#bbf7d0' },
  { label: 'Blue', color: '#bfdbfe' },
  { label: 'Pink', color: '#fbcfe8' },
  { label: 'Orange', color: '#fed7aa' },
] as const;

interface FormEditorProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
}

export function FormEditor({ value, onChange, label = 'Content', error }: FormEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [highlightColor, setHighlightColor] = useState<string>(HIGHLIGHT_COLORS[0].color);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
        link: false,
        underline: false,
      }),
      Underline,
      Link.configure({ openOnClick: false, HTMLAttributes: { class: 'text-blue-600 underline' } }),
      Image.configure({ HTMLAttributes: { class: 'rounded-lg max-w-full h-auto my-4' } }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Highlight.configure({ multicolor: true }),
      Placeholder.configure({ placeholder: 'Write your blog content...' }),
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: value,
    immediatelyRender: false,
    onUpdate: ({ editor: ed }) => onChange(ed.getHTML()),
    editorProps: {
      attributes: {
        class:
          'prose prose-sm  min-h-[320px] max-w-none px-4 py-3 focus:outline-none',
      },
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value, { emitUpdate: false });
    }
  }, [value, editor]);

  const setLink = useCallback(() => {
    if (!editor) return;
    const prev = editor.getAttributes('link').href as string | undefined;
    const url = window.prompt('Enter URL', prev || 'https://');
    if (url === null) return;
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);

  const insertImageByUrl = useCallback(() => {
    if (!editor) return;
    const url = window.prompt('Image URL');
    if (url) editor.chain().focus().setImage({ src: url }).run();
  }, [editor]);

  const handleImageUpload = useCallback(
    async (file: File) => {
      if (!editor) return;
      setUploading(true);
      try {
        const { data } = await mediaService.upload(file);
        if (data.success && data.data) {
          const src = mediaUrlFromUploadResponse(data.data);
          editor.chain().focus().setImage({ src }).run();
          toast.success('Image inserted');
        }
      } catch {
        toast.error('Image upload failed');
      } finally {
        setUploading(false);
      }
    },
    [editor]
  );

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleImageUpload(file);
    e.target.value = '';
  };

  if (!editor) return null;

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div
        className={cn(
          'overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm',
          error && 'border-red-500'
        )}
      >
        <div className="flex flex-wrap gap-0.5 border-b border-slate-200 bg-slate-50 p-2">
          <ToolbarGroup>
            <ToolBtn onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} title="Undo">
              <Undo className="h-4 w-4" />
            </ToolBtn>
            <ToolBtn onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} title="Redo">
              <Redo className="h-4 w-4" />
            </ToolBtn>
          </ToolbarGroup>

          <ToolbarDivider />

          <ToolbarGroup>
            <ToolBtn onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} active={editor.isActive('heading', { level: 1 })} title="Heading 1">
              <Heading1 className="h-4 w-4" />
            </ToolBtn>
            <ToolBtn onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive('heading', { level: 2 })} title="Heading 2">
              <Heading2 className="h-4 w-4" />
            </ToolBtn>
            <ToolBtn onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} active={editor.isActive('heading', { level: 3 })} title="Heading 3">
              <Heading3 className="h-4 w-4" />
            </ToolBtn>
          </ToolbarGroup>

          <ToolbarDivider />

          <ToolbarGroup>
            <ToolBtn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive('bold')} title="Bold">
              <Bold className="h-4 w-4" />
            </ToolBtn>
            <ToolBtn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive('italic')} title="Italic">
              <Italic className="h-4 w-4" />
            </ToolBtn>
            <ToolBtn onClick={() => editor.chain().focus().toggleUnderline().run()} active={editor.isActive('underline')} title="Underline">
              <UnderlineIcon className="h-4 w-4" />
            </ToolBtn>
            <ToolBtn onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive('strike')} title="Strikethrough">
              <Strikethrough className="h-4 w-4" />
            </ToolBtn>
            <ToolBtn
              onClick={() => editor.chain().focus().toggleHighlight({ color: highlightColor }).run()}
              active={editor.isActive('highlight')}
              title="Highlight"
            >
              <Highlighter className="h-4 w-4" />
            </ToolBtn>
            {HIGHLIGHT_COLORS.map((c) => (
              <button
                key={c.color}
                type="button"
                title={`Highlight ${c.label}`}
                onClick={() => {
                  setHighlightColor(c.color);
                  editor.chain().focus().setHighlight({ color: c.color }).run();
                }}
                className={cn(
                  'h-5 w-5 shrink-0 rounded border border-slate-300 transition-shadow',
                  highlightColor === c.color && 'ring-2 ring-blue-600 ring-offset-1',
                  editor.isActive('highlight', { color: c.color }) && 'ring-2 ring-blue-600'
                )}
                style={{ backgroundColor: c.color }}
              />
            ))}
            <ToolBtn
              onClick={() => editor.chain().focus().unsetHighlight().run()}
              disabled={!editor.isActive('highlight')}
              title="Remove highlight"
            >
              <Eraser className="h-4 w-4" />
            </ToolBtn>
            <ToolBtn onClick={() => editor.chain().focus().toggleCode().run()} active={editor.isActive('code')} title="Inline code">
              <Code className="h-4 w-4" />
            </ToolBtn>
          </ToolbarGroup>

          <ToolbarDivider />

          <ToolbarGroup>
            <ToolBtn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive('bulletList')} title="Bullet list">
              <List className="h-4 w-4" />
            </ToolBtn>
            <ToolBtn onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive('orderedList')} title="Numbered list">
              <ListOrdered className="h-4 w-4" />
            </ToolBtn>
            <ToolBtn onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive('blockquote')} title="Quote">
              <Quote className="h-4 w-4" />
            </ToolBtn>
            <ToolBtn onClick={() => editor.chain().focus().toggleCodeBlock().run()} active={editor.isActive('codeBlock')} title="Code block">
              <Code className="h-4 w-4" />
            </ToolBtn>
            <ToolBtn onClick={() => editor.chain().focus().setHorizontalRule().run()} title="Divider">
              <Minus className="h-4 w-4" />
            </ToolBtn>
          </ToolbarGroup>

          <ToolbarDivider />

          <ToolbarGroup>
            <ToolBtn onClick={() => editor.chain().focus().setTextAlign('left').run()} active={editor.isActive({ textAlign: 'left' })} title="Align left">
              <AlignLeft className="h-4 w-4" />
            </ToolBtn>
            <ToolBtn onClick={() => editor.chain().focus().setTextAlign('center').run()} active={editor.isActive({ textAlign: 'center' })} title="Align center">
              <AlignCenter className="h-4 w-4" />
            </ToolBtn>
            <ToolBtn onClick={() => editor.chain().focus().setTextAlign('right').run()} active={editor.isActive({ textAlign: 'right' })} title="Align right">
              <AlignRight className="h-4 w-4" />
            </ToolBtn>
          </ToolbarGroup>

          <ToolbarDivider />

          <ToolbarGroup>
            <ToolBtn onClick={setLink} active={editor.isActive('link')} title="Link">
              <Link2 className="h-4 w-4" />
            </ToolBtn>
            <ToolBtn onClick={insertImageByUrl} title="Image URL">
              <ImageIcon className="h-4 w-4" />
            </ToolBtn>
            <ToolBtn
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              title="Upload image"
            >
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ImageIcon className="h-4 w-4 text-slate-900" />
              )}
            </ToolBtn>
            <ToolBtn
              onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
              title="Insert table"
            >
              <TableIcon className="h-4 w-4" />
            </ToolBtn>
          </ToolbarGroup>
        </div>

        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={onFileChange} />
        <EditorContent editor={editor} />
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

function ToolbarGroup({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-0.5">{children}</div>;
}

function ToolbarDivider() {
  return <div className="mx-1 h-6 w-px bg-slate-200" />;
}

function ToolBtn({
  children,
  onClick,
  active,
  disabled,
  title,
}: {
  children: React.ReactNode;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  title?: string;
}) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'rounded-md p-1.5 text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900 disabled:opacity-40',
        active && 'bg-blue-600 text-white shadow-sm'
      )}
    >
      {children}
    </button>
  );
}
