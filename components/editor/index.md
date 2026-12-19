# Editor 富文本编辑器

基于 TipTap v3 的富文本编辑器，提供工具栏、链接面板、图片上传与设置、表格、代码块高亮与复制、颜色与对齐缩进、任务列表、全屏、明暗主题、Markdown 快捷输入、粘贴清洗、协同编辑、AI 写作与 @提及。本页示例来自 `@kui-editor/vue`。

## 何时使用

- 需要所见即所得的富文本编辑能力时。
- 需要表格、代码块、图片上传、全屏等完整编辑体验时。
- 需要在 Vue 与 React 项目中使用同一套交互与输出格式时。

## 代码演示

[基础用法](./demo/basic.vue?show=vertical)

- 通过 `v-model` 双向绑定 HTML，配合 `max-length` 与 `show-count` 展示字数统计，下方实时预览当前 HTML。

[自定义工具栏与实例方法](./demo/toolbar.vue?show=vertical)

- 通过 `toolbar` 传入工具栏项数组，只保留常用排版按钮；演示 `ref` 上的聚焦、插入内容、读取 JSON、重置与清空方法。

[只读、禁用与语言](./demo/states.vue?show=vertical)

- 切换只读与禁用状态观察工具栏和内容的变化，并可切换 `zh-CN` 与 `en-US` 文案。

[图片上传](./demo/upload.vue?show=vertical)

- 配置 `upload` 后自动出现「图片」按钮，支持选择、粘贴截图与拖拽图片；`accept` 与 `max-size` 对齐 kui Upload 的约定，错误通过 `@upload-error` 回调。

[表格与代码块](./demo/rich-content.vue?show=vertical)

- 初始内容包含表格、代码块与常用标记；光标进入表格或代码块会出现对应的上下文操作栏，工具栏末尾是全屏按钮。

[Markdown 快捷输入](./demo/markdown.vue?show=vertical)

- 在空段落输入 Markdown 语法会自动转换，包括标题、引用、列表、加粗、斜体、删除线、`++下划线++`、链接、图片、代码围栏与分割线；关闭开关后全部按字面量保留。

[粘贴清洗](./demo/paste-clean.vue?show=vertical)

- 粘贴外部 HTML 前按 schema 白名单重建内容：丢弃 script 与危险链接、把内联样式转成标记、保留代码块语言与表格跨度；按钮可直接模拟一次外部粘贴。

[排版增强](./demo/formatting.vue?show=vertical)

- 文字颜色与背景色调色板（含「默认」清除）、段落对齐与缩进、任务列表与分割线；下方实时预览当前 HTML。

[图片设置与上传占位](./demo/image-settings.vue?show=vertical)

- 点击文档中的图片打开设置栏，可调整对齐、宽度、替代文本或图片说明，也可以删除图片；上传时显示进度占位卡，支持取消、模拟失败后重试与移除。

[表格深度操作与代码块复制](./demo/table.vue?show=vertical)

- 表格操作栏提供上方/下方插入行、左侧/右侧插入列、删除行/列、合并/拆分单元格、切换表头行与删除表格，并可拖拽列边框调整列宽；代码块支持语言切换与一键复制。

[自定义工具栏项](./demo/custom-toolbar.vue?show=vertical)

- 在 `toolbar` 数组中混用内置名称与 `CustomToolbarItem` 对象：自定义 `label`、`icon` / `svgPath` 与 `run(editor, context)`，并可通过 `toolbar=false` 隐藏工具栏。

[内置 kui 组件联动](./demo/library-ui.vue?show=vertical)

- 工具栏按钮为 kui 的 `Tooltip + Button`，文字/背景颜色面板为 kui 的 `ColorPickerPanel`（拖选实时预览，点「完成」或面板外关闭），链接、AI、图片、表格操作栏直接使用 kui 的 `Input` / `TextArea` / `Button`，代码语言、图片宽度与文件选择使用 kui 的 `Select` / `Slider` / `Upload`，上传占位卡片与 @提及弹层使用 kui 的 `Progress` / `Button`。

[明暗主题](./demo/theme.vue?show=vertical)

- 通过 `theme="dark"` 或 `theme="light"` 强制主题，不传则跟随 kui 的 `[theme-mode="dark"]` 继承；切换后可打开面板检查对比度。

[协同编辑](./demo/collab.vue?show=vertical)

- 两个编辑器通过 `createLocalCollabNetwork` 共享同一个 Y.Doc 与 Awareness，输入内容与光标位置实时同步并显示远程光标标签。

[AI 写作](./demo/ai.vue?show=vertical)

- 配置 `ai.write` 适配器后出现「AI 写作」按钮，面板根据选区与前后文生成或润色文本，支持取消（AbortSignal）与失败提示。

[@提及](./demo/mention.vue?show=vertical)

- 配置 `mention.items(query)` 后输入触发字符唤起候选弹层（示例可切换 `@` / `#`），支持上下键切换、Enter / Tab 选择、Esc 或点击空白关闭与点击选择。

## Editor API

### Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| modelValue | 受控值，使用 `v-model` 双向绑定 | `string \| JSONContent` | - |
| defaultValue | 非受控初始内容 | `string \| JSONContent` | - |
| format | 值的输出格式 | `"html" \| "json"` | html |
| placeholder | 空文档时的占位提示 | `string` | 语言包默认文案 |
| readOnly | 只读，隐藏工具栏且内容不可编辑 | `boolean` | false |
| disabled | 禁用，工具栏置灰且不可操作 | `boolean` | false |
| maxLength | 最大字数限制，设置后自动显示计数 | `number` | - |
| toolbar | 工具栏项与显示顺序，可混排内置名称与自定义对象，传 `false` 隐藏工具栏 | `ToolbarEntry[] \| false` | 默认工具栏 |
| showCount | 是否显示底部字符计数 | `boolean` | false |
| locale | 语言包，支持 `zh-CN`、`en-US` 或局部覆盖 | `EditorLocaleInput` | zh-CN |
| autofocus | 挂载后是否聚焦到末尾 | `boolean` | false |
| requestLink | 自定义链接编辑处理器，传入后替换内置链接面板 | `(editor: Editor, currentHref: string) => void` | - |
| upload | 图片上传适配器，配置后默认工具栏自动出现图片按钮，并启用粘贴与拖拽上传 | `EditorImageUploadHandler` | - |
| accept | 图片选择与校验规则，语法同 kui Upload | `string` | image/* |
| maxSize | 单张图片大小上限，单位 KB | `number` | - |
| multiple | 一次选择、粘贴或拖拽是否处理多张图片 | `boolean` | true |
| highlight | 代码块语法高亮器，传 `fromHighlightJs(hljs)` 可适配 highlight.js | `EditorHighlighter` | 内置分词器 |
| markdownShortcuts | 是否启用 Markdown 快捷输入与 Markdown 粘贴转换，创建编辑器时读取 | `boolean` | true |
| pasteClean | 是否在粘贴外部 HTML 前执行清洗，创建编辑器时读取 | `boolean` | true |
| theme | 强制当前编辑器的明暗主题，不传时跟随 kui 的 `[theme-mode="dark"]` | `"light" \| "dark"` | - |
| extensions | 追加到内置预设之后的自定义 TipTap 扩展，内联数组请保持引用稳定或 memo 化 | `Extensions` | - |
| collab | 启用 Yjs 协同（Collaboration + CollaborationCaret），变化时重建实例 | `EditorCollabOptions` | - |
| ai | AI 写作适配器，配置后默认工具栏出现「AI 写作」按钮与面板 | `EditorAIOptions` | - |
| mention | @提及配置，输入触发字符时弹出由 `items(query)` 提供的候选列表 | `EditorMentionOptions` | - |

### Events

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| update:modelValue | 文档内容变化时触发，支持 `v-model` 自动同步 | `(value: string \| JSONContent) => void` |
| change | 文档内容变化时触发，携带全部输出格式、编辑器实例与 `payload.schemaVersion` | `(value: string \| JSONContent, payload: EditorChangePayload) => void` |
| focus | 编辑器获得焦点时触发 | `(event: FocusEvent) => void` |
| blur | 编辑器失去焦点时触发 | `(event: FocusEvent) => void` |
| ready | 编辑器创建完成后触发，参数为编辑器实例 | `(editor: Editor) => void` |
| upload-error | 每个被拒绝或上传失败的图片文件回调一次 | `(error: EditorUploadError) => void` |

### 内置的 kui 组件

`@kui-editor/vue` 以 `kui-vue` 为 peerDependency，编辑器界面直接由 kui 组件构成，不需要额外的插槽或包装组件：

- 工具栏：`Tooltip` + `Button`（图标由 `kui-icons` 的 `SVGPathItem[]` 传入 `Button` 的 `icon`）
- 颜色面板：`ColorPickerPanel`（带预设色、实时预览与「默认」「完成」按钮）
- 链接面板、AI 面板、图片设置栏、表格与代码操作栏：`Input`、`TextArea`、`Button`
- 代码块语言、图片宽度与图片选择：`Select`、`Slider`、`Upload`（隐藏文件选择器，拦截原始文件后交给编辑器上传适配器）
- 上传占位卡片与 @提及弹层：`Progress` + `Button`（进度条与取消/重试/移除按钮）、`Button`（提及候选项）

安装：

```bash
pnpm add kui-vue @kui-editor/vue
```

### 工具栏项

`undo`、`redo`、`bold`、`italic`、`underline`、`strike`、`code`、`textColor`、`backgroundColor`、`heading1`、`heading2`、`heading3`、`blockquote`、`bulletList`、`orderedList`、`taskList`、`outdent`、`indent`、`alignLeft`、`alignCenter`、`alignRight`、`alignJustify`、`codeBlock`、`link`、`unlink`、`image`、`horizontalRule`、`table`、`clearFormat`、`fullscreen`、`ai`。

相邻同组项合并为一组并绘制分隔线。默认工具栏按上面的顺序展示（配置了 `ai` 时在 `fullscreen` 前插入 `ai`，配置了 `upload` 时才包含 `image`）；`table` 始终存在，光标不在表格内时置灰，插入操作由表格操作栏接管。

### 自定义工具栏项

`toolbar` 接受 `ToolbarEntry[]`，内置项名称与自定义对象可以任意混排；传入 `false` 隐藏工具栏。

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| name | 唯一名称，同时写入按钮的 `data-item` | `string` |
| label | 按钮文案与无障碍名称 | `string` |
| icon | 复用内置图标名 | `ToolbarIconName` |
| svgPath | 自定义 SVG path（24x24 viewBox），可传单个 path 或多个 path 组成的数组 | `string \| readonly string[]` |
| group | 分组键，相邻同组按钮合并为一组 | `string` |
| run | 点击处理函数，可调用 `context.requestLink`、`context.requestImage`、`context.openPalette`、`context.requestAI` 与 `context.toggleFullscreen` | `(editor: Editor, context: ToolbarContext) => void` |
| isActive | 当前是否处于激活态（按钮高亮） | `(editor: Editor) => boolean` |
| isDisabled | 当前是否禁用 | `(editor: Editor) => boolean` |

### 主题

不传 `theme` 时跟随 kui 的 `[theme-mode="dark"]` 继承；传 `theme="dark"` 或 `theme="light"` 时只作用于当前编辑器，并同步到链接面板、颜色面板、AI 面板与 @提及弹层。编辑器自身的 CSS 变量均基于 `--kui-*` 设计变量并带兜底值，可独立使用。

### 协同编辑

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| document | 共享的 Yjs 文档，必填 | `Y.Doc` |
| field | 文档内的 XmlFragment 名称 | `string` |
| awareness | Awareness 实例，传入后显示远程光标与用户标签 | `Awareness` |
| user | 本地用户信息，用于远程光标标签 | `EditorCollabUser` |

配置 `collab` 后使用 Collaboration + CollaborationCaret 扩展，并关闭内置 undo/redo（撤销由 Yjs 协同管理）。`@kui-editor/vue` 额外导出 `createLocalCollabNetwork(users)`，用于同一页面内的多编辑器演示（在多个 Y.Doc 与 Awareness 之间互转更新）；生产环境请把 WebSocket 提供者（Hocuspocus、y-websocket 等）的 `document` 与 `awareness` 传入。修改 `document`、`field`、`awareness` 或 `user` 会重建编辑器并保留当前内容。

### AI 写作

配置 `ai` 后工具栏自动出现「AI 写作」按钮，点击打开面板。

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| write | 生成适配器，可返回字符串或 Promise；多行文本按换行拆成段落 | `EditorAIHandler` |
| prompt | 面板默认指令，覆盖语言包默认的“请润色这段文字” | `string` |

`write(request)` 收到的 `request` 包含 `prompt`（用户输入）、`selection`（选中纯文本）、`before` 与 `after`（前后各最多 2000 字上下文）以及 `signal`（点击取消或关闭面板时触发 abort）。生成结果替换当前选区；没有选区时插入到光标处；空白结果会被忽略；请求失败时面板显示错误并可重试，文档保持不变。

### @提及

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| items | 根据已输入的查询词返回候选，可同步或异步 | `(query: string) => EditorMentionItem[] \| Promise<EditorMentionItem[]>` |
| char | 触发字符，默认为 `@` | `string` |
| onSelect | 插入提及后回调 | `(item: EditorMentionItem, editor: Editor) => void` |

`EditorMentionItem` 为 `{ id, label, description? }`；`description` 只显示在弹层中，不写入文档。弹层支持上下键切换、Enter 或 Tab 确认、Esc 或点击空白处关闭、点击选择；插入结果为 `<span class="k-editor-mention" data-type="mention" data-id data-label>@label</span>`，不包含弹层 DOM。修改触发字符会重建编辑器并保留内容。

### 内容安全与 schema 版本

`change` 事件的 `payload` 携带 `schemaVersion`（当前为 `3`），服务端可结合 `isSupportedSchemaVersion(version)` 判断已存内容是否兼容。`sanitizeHTML(html)` 是纯字符串实现的 DOM-free 清洗器（可在 Node / SSR 使用），保留编辑器输出的标签、样式与 `data-*` 约定（含图片、表格、任务列表、缩进与 @提及），过滤脚本、危险链接与事件属性。

### 实例方法

| 方法 | 说明 | 参数 |
| --- | --- | --- |
| focus | 聚焦编辑器，可指定位置 | `position?: "start" \| "end" \| number \| boolean` |
| blur | 让编辑器失焦 | - |
| clear | 清空文档内容 | - |
| getHTML | 读取当前 HTML | - |
| getJSON | 读取当前 ProseMirror JSON | - |
| getText | 读取当前纯文本 | - |
| getCharacterCount | 读取当前字符数 | - |
| setContent | 替换文档内容并同步触发 `change` | `value: string \| JSONContent, format?: "html" \| "json"` |
| isEmpty | 判断文档是否为空 | - |
| undo | 撤销 | - |
| redo | 重做 | - |

`editor` 属性可直接访问底层 TipTap 编辑器实例。
