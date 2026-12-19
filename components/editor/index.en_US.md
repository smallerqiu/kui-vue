# Editor

A rich text editor built on TipTap v3 with a toolbar, link panel, image upload and settings, tables, code block highlighting and copy, colors, alignment, indentation, task lists, fullscreen, light/dark themes, Markdown shortcuts, paste cleaning, collaboration, AI writing and @mentions. The examples on this page use `@kui-editor/vue`.

## When to Use

- When you need WYSIWYG rich text editing.
- When you need tables, code blocks, image upload and fullscreen in one editor.
- When Vue and React projects should share the same interactions and output format.

## Examples

[Basic Usage](./demo/basic.vue?show=vertical)

- Bind HTML with `v-model`, limit length with `max-length`, show the character count with `show-count` and preview the HTML below.

[Custom Toolbar and Instance Methods](./demo/toolbar.vue?show=vertical)

- Pass a toolbar item array to keep only common formatting buttons; demonstrates focus, content insertion, JSON reading, reset and clear methods on the component ref.

[Read-only, Disabled and Locale](./demo/states.vue?show=vertical)

- Toggle read-only and disabled states to see how the toolbar and content react, and switch the locale between `zh-CN` and `en-US`.

[Image Upload](./demo/upload.vue?show=vertical)

- Configuring `upload` adds the Image button automatically and enables file picking, pasted screenshots and dropped images; `accept` and `max-size` follow kui Upload conventions and errors are reported through `@upload-error`.

[Tables and Code Blocks](./demo/rich-content.vue?show=vertical)

- Initial content includes a table, a code block and common marks; placing the caret in a table or code block reveals its contextual bar, and the last toolbar button toggles fullscreen.

[Markdown Shortcuts](./demo/markdown.vue?show=vertical)

- Type Markdown syntax at the start of an empty paragraph to convert it automatically: headings, quotes, lists, bold, italic, strikethrough, `++underline++`, links, images, code fences and horizontal rules; turning the switch off keeps everything literal.

[Paste Cleaning](./demo/paste-clean.vue?show=vertical)

- Pasted external HTML is rebuilt against the schema allowlist before parsing: scripts and unsafe links are dropped, inline styles become marks, and code languages and table spans are preserved; the buttons simulate an external paste.

[Formatting](./demo/formatting.vue?show=vertical)

- Text color and background color swatches (with a default/clear action), paragraph alignment and indentation, task lists and horizontal rules; the HTML preview updates live below.

[Image Settings and Upload Placeholders](./demo/image-settings.vue?show=vertical)

- Click an image to open the settings bar and change alignment, width, alt text or caption, or remove the image; uploading shows a progress card that can be cancelled, retried after a simulated failure, or removed.

[Table Actions and Code Copy](./demo/table.vue?show=vertical)

- The table bar offers insert row above/below, insert column left/right, delete row/column, merge/split cells, toggle header row and delete table, and column borders can be dragged to resize; code blocks support language switching and one-click copy.

[Custom Toolbar Items](./demo/custom-toolbar.vue?show=vertical)

- Mix built-in names with `CustomToolbarItem` objects in the `toolbar` array: custom `label`, `icon` / `svgPath` and `run(editor, context)`, plus `toolbar=false` to hide the toolbar.

[Built-in kui Components](./demo/library-ui.vue?show=vertical)

- Toolbar buttons are kui's `Tooltip + Button`, the text/background color panel is kui's `ColorPickerPanel` (drag to preview live, confirm or click outside to close), the link, AI, image, table and code bars use kui's `Input` / `TextArea` / `Button` directly, code language, image width and file picking use kui's `Select` / `Slider` / `Upload`, and upload placeholder cards and @mention popups use kui's `Progress` / `Button`.

[Theme](./demo/theme.vue?show=vertical)

- Force `theme="dark"` or `theme="light"`, or omit it to inherit kui's `[theme-mode="dark"]`; after switching, check the toolbar, panels and code blocks for contrast.

[Collaboration](./demo/collab.vue?show=vertical)

- Two editors share one Y.Doc and Awareness through `createLocalCollabNetwork`: content and caret positions sync in real time with remote cursor labels.

[AI Writing](./demo/ai.vue?show=vertical)

- Configuring the `ai.write` adapter adds the AI writing button; the panel generates or polishes text from the selection and surrounding context, and supports cancellation via `AbortSignal` plus failure states.

[@Mentions](./demo/mention.vue?show=vertical)

- Configuring `mention.items(query)` opens a suggestion popup when the trigger character is typed (defaults to `@`, switchable to `#` in the example) with arrow-key navigation, Enter / Tab to insert, Esc or outside click to dismiss and click-to-select.

## Editor API

### Props

| Property | Description | Type | Default |
| --- | --- | --- | --- |
| modelValue | Bound value, used with `v-model` | `string \| JSONContent` | - |
| defaultValue | Initial content for uncontrolled usage | `string \| JSONContent` | - |
| format | Output format of the bound value | `"html" \| "json"` | html |
| placeholder | Placeholder shown while the document is empty | `string` | Localized default |
| readOnly | Read-only mode hides the toolbar and blocks editing | `boolean` | false |
| disabled | Disabled mode grays out the toolbar and blocks editing | `boolean` | false |
| maxLength | Character limit, also shows the counter when set | `number` | - |
| toolbar | Toolbar items and order, mixing built-in names and custom objects; pass `false` to hide the toolbar | `ToolbarEntry[] \| false` | Default toolbar |
| showCount | Whether to show the footer character count | `boolean` | false |
| locale | Locale pack, accepts `zh-CN`, `en-US` or a partial override | `EditorLocaleInput` | zh-CN |
| autofocus | Focus the end of the document after mounting | `boolean` | false |
| requestLink | Custom link handler that replaces the built-in link panel | `(editor: Editor, currentHref: string) => void` | - |
| upload | Image upload adapter; adds the Image button to the default toolbar and enables pasted and dropped image uploads | `EditorImageUploadHandler` | - |
| accept | Image picker and validation rule, same syntax as kui Upload | `string` | image/* |
| maxSize | Per-image size limit in KB | `number` | - |
| multiple | Whether to process multiple images per pick, paste or drop | `boolean` | true |
| highlight | Code block syntax highlighter; pass `fromHighlightJs(hljs)` to adapt highlight.js | `EditorHighlighter` | Built-in tokenizer |
| markdownShortcuts | Enable Markdown shortcuts and Markdown paste conversion; read when the editor is created | `boolean` | true |
| pasteClean | Clean pasted external HTML through the shared sanitizer; read when the editor is created | `boolean` | true |
| theme | Force a color scheme for this editor; omit to inherit kui's `[theme-mode="dark"]` | `"light" \| "dark"` | - |
| extensions | Extra TipTap extensions appended after the built-in preset; memoize inline arrays | `Extensions` | - |
| collab | Enable Yjs collaboration (Collaboration + CollaborationCaret); rebuilds when changed | `EditorCollabOptions` | - |
| ai | AI writing adapter; enables the AI toolbar item and panel when provided | `EditorAIOptions` | - |
| mention | @mention configuration; opens a suggestion popup fed by `items(query)` | `EditorMentionOptions` | - |

### Events

| Event | Description | Parameters |
| --- | --- | --- |
| update:modelValue | Fired when the document changes; keeps `v-model` in sync | `(value: string \| JSONContent) => void` |
| change | Fired when the document changes, with all output formats, the editor instance and `payload.schemaVersion` | `(value: string \| JSONContent, payload: EditorChangePayload) => void` |
| focus | Fired when the editor receives focus | `(event: FocusEvent) => void` |
| blur | Fired when the editor loses focus | `(event: FocusEvent) => void` |
| ready | Fired once the editor has been created, with the editor instance | `(editor: Editor) => void` |
| upload-error | Fired once for each rejected or failed image file | `(error: EditorUploadError) => void` |

### Built-in kui Components

`@kui-editor/vue` lists `kui-vue` as a peer dependency and builds its UI directly from kui components, with no extra slots or wrapper components required:

- Toolbar: `Tooltip` + `Button` (icons come from `kui-icons` as `SVGPathItem[]` passed to `Button`'s `icon` prop)
- Color panel: `ColorPickerPanel` (with preset swatches, live preview and "Default" / "Done" buttons)
- Link panel, AI panel, image settings bar, table and code bars: `Input`, `TextArea`, `Button`
- Code block language, image width and image picking: `Select`, `Slider`, `Upload` (hidden picker that intercepts the raw file and hands it to the editor upload adapter)
- Upload placeholder cards and @mention popup: `Progress` + `Button` (progress bar and cancel/retry/remove buttons), `Button` (mention items)

Install:

```bash
pnpm add kui-vue @kui-editor/vue
```

### Toolbar Items

`undo` `redo` `bold` `italic` `underline` `strike` `code` `textColor` `backgroundColor` `heading1` `heading2` `heading3` `blockquote` `bulletList` `orderedList` `taskList` `outdent` `indent` `alignLeft` `alignCenter` `alignRight` `alignJustify` `codeBlock` `link` `unlink` `image` `horizontalRule` `table` `clearFormat` `fullscreen` `ai`

Adjacent items in the same group are merged and separated from other groups by a divider. The default toolbar follows the list above (`ai` is inserted before `fullscreen` only when `ai` is configured, and `image` only when `upload` is configured); `table` is always present and is disabled outside a table because the table bar handles insertions.

### Custom Toolbar Items

`toolbar` accepts `ToolbarEntry[]`, mixing built-in names with custom objects arbitrarily; pass `false` to hide the toolbar.

| Field | Description | Type |
| --- | --- | --- |
| name | Unique name, also written to the button's `data-item` | `string` |
| label | Button text and accessible name | `string` |
| icon | Reuse a built-in icon name | `ToolbarIconName` |
| svgPath | Custom SVG path data (24x24 viewBox), a single path or an array of paths | `string \| readonly string[]` |
| group | Group key; adjacent items in the same group merge together | `string` |
| run | Click handler; may call `context.requestLink`, `context.requestImage`, `context.openPalette`, `context.requestAI` and `context.toggleFullscreen` | `(editor: Editor, context: ToolbarContext) => void` |
| isActive | Whether the button is active (highlighted) | `(editor: Editor) => boolean` |
| isDisabled | Whether the button is disabled | `(editor: Editor) => boolean` |

### Theme

Omit `theme` to inherit kui's `[theme-mode="dark"]`; pass `theme="dark"` or `theme="light"` to scope a scheme to this editor. The forced scheme is mirrored onto the link panel, color panel, AI panel and @mention popup. Editor CSS variables read `--kui-*` design tokens with fallbacks, so the component also works standalone.

### Collaboration

| Field | Description | Type |
| --- | --- | --- |
| document | Shared Yjs document (required) | `Y.Doc` |
| field | XmlFragment name inside the document | `string` |
| awareness | Awareness instance; enables remote carets and user labels | `Awareness` |
| user | Local user shown on remote cursor labels | `EditorCollabUser` |

Configuring `collab` adds Collaboration + CollaborationCaret and turns off the built-in undo/redo extension (history is managed by Yjs). `@kui-editor/react` also exports `createLocalCollabNetwork(users)` for same-page demos that relay document and awareness updates between peers; in production pass the `document` and `awareness` of your WebSocket provider (Hocuspocus, y-websocket, ...). Changing `document`, `field`, `awareness` or `user` rebuilds the editor while preserving content.

### AI Writing

Configuring `ai` adds the AI writing toolbar button and panel.

| Field | Description | Type |
| --- | --- | --- |
| write | Generation adapter returning text or a Promise; newlines become paragraphs | `EditorAIHandler` |
| prompt | Default instruction in the panel, overriding the localized "Polish this text" | `string` |

`write(request)` receives `prompt`, `selection` (selected plain text), `before` and `after` (up to 2000 characters of context each) and `signal` (aborted on cancel or panel close). The result replaces the selection, or is inserted at the caret when collapsed; whitespace-only results are ignored; failures show an error state and keep the document unchanged.

### @Mentions

| Field | Description | Type |
| --- | --- | --- |
| items | Returns candidates for the typed query, sync or async | `(query: string) => EditorMentionItem[] \| Promise<EditorMentionItem[]>` |
| char | Trigger character, defaults to `@` | `string` |
| onSelect | Called after a mention is inserted | `(item: EditorMentionItem, editor: Editor) => void` |

`EditorMentionItem` is `{ id, label, description? }`; `description` only appears in the popup and is not stored in the document. The popup supports arrow keys, Enter or Tab to insert, Esc or outside click to dismiss and click-to-select. The inserted node is `<span class="k-editor-mention" data-type="mention" data-id data-label>@label</span>`; changing the trigger character rebuilds the editor and preserves content.

### Schema Version and Sanitizing

`change` payloads carry `schemaVersion` (currently `3`); combine it with `isSupportedSchemaVersion(version)` to validate stored content on the server. `sanitizeHTML(html)` is a DOM-free string sanitizer that runs in Node / SSR and keeps the editor's tag, style and `data-*` conventions (images, tables, task lists, indentation and mentions) while dropping scripts, unsafe URLs and event attributes.

### Instance Methods

| Method | Description | Parameters |
| --- | --- | --- |
| focus | Focus the editor, optionally at a position | `position?: "start" \| "end" \| number \| boolean` |
| blur | Blur the editor | - |
| clear | Clear the document | - |
| getHTML | Read the current HTML | - |
| getJSON | Read the current ProseMirror JSON | - |
| getText | Read the current plain text | - |
| getCharacterCount | Read the current character count | - |
| setContent | Replace the document and emit `change` | `value: string \| JSONContent, format?: "html" \| "json"` |
| isEmpty | Check whether the document is empty | - |
| undo | Undo the last change | - |
| redo | Redo the last undone change | - |

The `editor` property exposes the underlying TipTap editor instance directly.
