
"use client"

import { useEditor, EditorContent, type Editor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import {
  Bold,
  Strikethrough,
  Italic,
  List,
  ListOrdered,
  Heading1,
  Heading2,
  Heading3,
  Quote,
  Code,
  Link as LinkIcon,
  ChevronDown,
  Pilcrow,
  Type,
  Palette,
} from 'lucide-react'
import { Toggle } from '@/components/ui/toggle'
import { useCallback, useState } from 'react'
import Link from '@tiptap/extension-link'
import TextStyle from '@tiptap/extension-text-style'
import FontFamily from '@tiptap/extension-font-family'
import { Popover, PopoverContent, PopoverTrigger } from './popover'
import { Button } from './button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './dropdown-menu'
import { FontSize } from '@/lib/tiptap-fontsize'
import { Color } from '@tiptap/extension-color'
import { Input } from './input'
import DOMPurify from 'dompurify'

type TiptapToolbarProps = {
  editor: Editor | null
}

const fonts = [
    { name: 'Inter', value: 'Inter, sans-serif' },
    { name: 'PT Sans', value: 'PT Sans, sans-serif' },
    { name: 'Serif', value: 'serif' },
    { name: 'Monospace', value: 'monospace' },
    { name: 'Cursive', value: 'cursive' },
    { name: 'Roboto', value: 'Roboto, sans-serif' },
    { name: 'Lato', value: 'Lato, sans-serif' },
    { name: 'Montserrat', value: 'Montserrat, sans-serif' },
    { name: 'Oswald', value: 'Oswald, sans-serif' },
    { name: 'Lora', value: 'Lora, serif' },
    { name: 'Merriweather', value: 'Merriweather, serif' },
    { name: 'Playfair Display', value: 'Playfair Display, serif' },
    { name: 'Inconsolata', value: 'Inconsolata, monospace' },
    { name: 'Pacifico', value: 'Pacifico, cursive' },
]

const fontSizes = [ '8px', '10px', '12px', '14px', '16px', '18px', '24px', '30px', '36px', '48px' ];


const TiptapToolbar = ({ editor }: TiptapToolbarProps) => {
  if (!editor) {
    return null
  }
  
  const setLink = useCallback(() => {
    const previousUrl = editor.getAttributes('link').href
    const url = window.prompt('URL', previousUrl)

    // cancelled
    if (url === null) {
      return
    }

    // empty
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
      return
    }

    // update link
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
  }, [editor])

  const [customFontSize, setCustomFontSize] = useState('')

  const handleCustomFontSize = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
        e.preventDefault()
        const size = e.currentTarget.value;
        if (size && !isNaN(parseFloat(size))) {
            editor.chain().focus().setFontSize(`${parseFloat(size)}px`).run()
        }
    }
  }


  return (
    <div className="border border-input bg-transparent rounded-md p-1 flex flex-wrap gap-1">
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                 <Button variant="ghost" size="sm" className="w-32 justify-start">
                    {editor.isActive('heading', { level: 1 }) && <Heading1 className="h-4 w-4 mr-2" />}
                    {editor.isActive('heading', { level: 2 }) && <Heading2 className="h-4 w-4 mr-2" />}
                    {editor.isActive('heading', { level: 3 }) && <Heading3 className="h-4 w-4 mr-2" />}
                    {editor.isActive('paragraph') && <Pilcrow className="h-4 w-4 mr-2" />}
                    <span className='truncate'>
                        {editor.isActive('heading', { level: 1 }) ? 'Heading 1' : ''}
                        {editor.isActive('heading', { level: 2 }) ? 'Heading 2' : ''}
                        {editor.isActive('heading', { level: 3 }) ? 'Heading 3' : ''}
                        {editor.isActive('paragraph') ? 'Paragraph' : ''}
                    </span>
                    <ChevronDown className="h-4 w-4 ml-auto" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem onClick={() => editor.chain().focus().setParagraph().run()} className={editor.isActive('paragraph') ? 'is-active' : ''}>
                    <Pilcrow className="h-4 w-4 mr-2" />
                    Paragraph
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} className={editor.isActive('heading', { level: 1 }) ? 'is-active' : ''}>
                    <Heading1 className="h-4 w-4 mr-2" />
                    Heading 1
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={editor.isActive('heading', { level: 2 }) ? 'is-active' : ''}>
                    <Heading2 className="h-4 w-4 mr-2" />
                    Heading 2
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={editor.isActive('heading', { level: 3 }) ? 'is-active' : ''}>
                    <Heading3 className="h-4 w-4 mr-2" />
                    Heading 3
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>

        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="sm" className="w-36 justify-start">
                    <span className="truncate">{editor.getAttributes('textStyle').fontFamily?.split(',')[0] || 'Inter'}</span>
                    <ChevronDown className="h-4 w-4 ml-auto" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-48 p-1">
                {fonts.map(font => (
                    <button
                        key={font.value}
                        onClick={() => editor.chain().focus().setFontFamily(font.value).run()}
                        className={`w-full text-left p-2 text-sm rounded-sm hover:bg-accent ${editor.isActive('textStyle', { fontFamily: font.value }) ? 'bg-accent' : ''}`}
                        style={{fontFamily: font.value}}
                    >
                        {font.name}
                    </button>
                ))}
                 <button
                    onClick={() => editor.chain().focus().unsetFontFamily().run()}
                    className="w-full text-left p-2 text-sm rounded-sm hover:bg-accent"
                >
                    Reset
                </button>
            </PopoverContent>
        </Popover>

        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="sm" className="w-28 justify-start">
                    <Type className="h-4 w-4 mr-2" />
                    <span className="truncate">
                        {editor.getAttributes('textStyle').fontSize || 'Default'}
                    </span>
                    <ChevronDown className="h-4 w-4 ml-auto" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-40 p-1" align="start">
                <div className="p-2">
                    <Input
                        type="text"
                        placeholder="e.g. 15px"
                        className="h-8"
                        onChange={(e) => setCustomFontSize(e.target.value)}
                        onKeyDown={handleCustomFontSize}
                    />
                </div>
                 <button
                    onClick={() => editor.chain().focus().unsetFontSize().run()}
                    className="w-full text-left p-2 text-sm rounded-sm hover:bg-accent"
                >
                    Default
                </button>
                {fontSizes.map(size => (
                    <button
                        key={size}
                        onClick={() => editor.chain().focus().setFontSize(size).run()}
                        className={`w-full text-left p-2 text-sm rounded-sm hover:bg-accent ${editor.isActive('textStyle', { fontSize: size }) ? 'bg-accent' : ''}`}
                    >
                        {size}
                    </button>
                ))}
            </PopoverContent>
        </Popover>

        <div className="relative">
            <Toggle
                size="sm"
                pressed={editor.isActive('textStyle')}
                onClick={() => (document.querySelector('input[type=color]') as HTMLInputElement)?.click()}
            >
                <Palette className="h-4 w-4" />
            </Toggle>
            <input
                type="color"
                className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                onInput={(event) => editor.chain().focus().setColor((event.target as HTMLInputElement).value).run()}
                value={editor.getAttributes('textStyle').color || '#000000'}
                data-testid="setColor"
            />
        </div>

       <Toggle
        size="sm"
        pressed={editor.isActive('bold')}
        onPressedChange={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        pressed={editor.isActive('italic')}
        onPressedChange={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic className="h-4 w-4" />
      </Toggle>
       <Toggle
        size="sm"
        pressed={editor.isActive('strike')}
        onPressedChange={() => editor.chain().focus().toggleStrike().run()}
      >
        <Strikethrough className="h-4 w-4" />
      </Toggle>
       <Toggle
        size="sm"
        pressed={editor.isActive('link')}
        onPressedChange={setLink}
      >
        <LinkIcon className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        pressed={editor.isActive('bulletList')}
        onPressedChange={() => editor.chain().focus().toggleBulletList().run()}
      >
        <List className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        pressed={editor.isActive('orderedList')}
        onPressedChange={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        pressed={editor.isActive('blockquote')}
        onPressedChange={() => editor.chain().focus().toggleBlockquote().run()}
      >
        <Quote className="h-4 w-4" />
      </Toggle>
        <Toggle
        size="sm"
        pressed={editor.isActive('codeBlock')}
        onPressedChange={() => editor.chain().focus().toggleCodeBlock().run()}
      >
        <Code className="h-4 w-4" />
      </Toggle>
    </div>
  )
}


interface RichTextEditorProps {
    value: string;
    onChange: (richText: string) => void;
    disabled?: boolean;
}

export default function RichTextEditor({ value, onChange, disabled }: RichTextEditorProps) {

  const editor = useEditor({
    extensions: [
        StarterKit.configure({
            codeBlock: {
                HTMLAttributes: {
                    class: 'bg-muted rounded-md p-4 my-4 text-sm',
                },
            },
            heading: {
              levels: [1, 2, 3],
            },
            listItem: {
                HTMLAttributes: {
                    class: 'leading-normal',
                },
                content: 'paragraph',
            },
            bulletList: {
                HTMLAttributes: {
                    class: 'list-disc list-outside leading-normal',
                },
            },
            orderedList: {
                HTMLAttributes: {
                    class: 'list-decimal list-outside leading-normal',
                },
            },
        }),
        Link.configure({
          openOnClick: false,
          autolink: true,
          HTMLAttributes: {
            target: '_blank',
            rel: 'noopener noreferrer',
            class: 'text-primary hover:underline',
          },
        }),
        TextStyle,
        FontFamily.configure({
            types: ['textStyle'],
        }),
        FontSize,
        Color.configure({
            types: ['textStyle'],
        }),
    ],
    content: value,
    editorProps: {
      attributes: {
        class: 'prose dark:prose-invert prose-sm sm:prose-base lg:prose-lg xl:prose-2xl m-5 focus:outline-none h-[300px] overflow-y-auto',
      },
      transformPastedHTML(html) {
          if (typeof window === 'undefined') return html;
          return DOMPurify.sanitize(html, {
              ALLOWED_TAGS: ['h1', 'h2', 'h3', 'p', 'strong', 'em', 'ul', 'ol', 'li', 'blockquote', 'br', 'a'],
              ALLOWED_ATTR: ['href', 'target', 'rel'],
          });
      },
    },
    onUpdate({ editor }) {
        onChange(editor.getHTML());
    },
    editable: !disabled,
  })

  return (
    <div className='flex flex-col gap-2'>
        <TiptapToolbar editor={editor} />
        <div className="border border-input bg-transparent rounded-md">
            <EditorContent editor={editor} />
        </div>
    </div>
  )
}
