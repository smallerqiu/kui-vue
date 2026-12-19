<template>
  <div class="editor-demo">
    <div class="editor-demo-actions">
      <span class="editor-demo-tip">
        编辑器内置使用 kui-vue 的 <code>Button</code>、<code>Tooltip</code>、<code>ColorPickerPanel</code>、
        <code>Input</code>、<code>TextArea</code>、<code>Select</code>、<code>Slider</code>、<code>Upload</code>、<code>Progress</code>
        等组件（工具栏、颜色面板、链接面板、代码块/表格操作栏、图片设置与文件选择全部由 kui 组件构成）：
        工具栏悬停可看到 kui 文字提示，文字颜色 / 背景颜色面板即 kui 的 <code>ColorPickerPanel</code>（拖选实时预览，
        点「完成」或面板外关闭）。<code>@kui-editor/vue</code> 以 <code>kui-vue</code> 为 peerDependency，按需安装即可。
      </span>
    </div>
    <KEditor v-model="html" :toolbar="toolbar" placeholder="选中文字后点颜色按钮试试 kui 颜色选择器…" />
    <details class="editor-demo-details">
      <summary>查看当前 HTML</summary>
      <pre class="editor-demo-output">{{ html }}</pre>
    </details>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { KEditor, type KEditorProps, type ToolbarEntry } from "@kui-editor/vue";
import "@kui-editor/vue/style.css";

const initialHtml =
  '<h2>内置 kui 组件</h2><p>工具栏按钮使用 <strong>kui Button + Tooltip</strong>，悬停可看到 kui 的文字提示气泡。</p><p>选中一段文字，点击「文字颜色」或「背景颜色」，面板就是 <strong>kui ColorPickerPanel</strong>：拖动取色会实时写入选区，面板保持打开，点「完成」或面板外关闭。</p>';

const html = ref<NonNullable<KEditorProps["modelValue"]>>(initialHtml);

const toolbar: ToolbarEntry[] = [
  "undo",
  "redo",
  "bold",
  "italic",
  "underline",
  "textColor",
  "backgroundColor",
  {
    name: "review",
    label: "标记已读",
    group: "custom",
    svgPath: "M5 12.5l4.2 4.2L19 7",
    run: (editor) => {
      editor.chain().focus().insertContent("<p>已复核 ✓</p>").run();
    },
  },
  "link",
  "clearFormat",
];
</script>
<style scoped>
.editor-demo {
  display: grid;
  gap: 12px;
}
.editor-demo-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
.editor-demo-tip {
  color: var(--kui-color-text-secondary, #666);
  font-size: 12px;
  line-height: 1.6;
}
.editor-demo-details summary {
  cursor: pointer;
  color: var(--kui-color-primary, #165dff);
  font-size: 13px;
  margin-bottom: 8px;
}
.editor-demo-output {
  margin: 0;
  padding: 10px 12px;
  max-height: 200px;
  overflow: auto;
  border: 1px solid var(--kui-color-border, #e5e6eb);
  border-radius: 6px;
  background: var(--kui-color-bg-component, #f7f8fa);
  color: var(--kui-color-text-secondary, #666);
  font-size: 12px;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
