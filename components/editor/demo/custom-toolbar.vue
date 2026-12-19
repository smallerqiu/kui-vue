<template>
  <div class="editor-demo">
    <div class="editor-demo-actions">
      <Checkbox v-model="hideToolbar">隐藏工具栏（toolbar=false）</Checkbox>
      <span class="editor-demo-tip">
        自定义按钮支持 label、icon 或 svgPath，run(editor, context) 可调用 context.requestLink 等能力。
      </span>
    </div>
    <KEditor
      v-model="html"
      :toolbar="hideToolbar ? false : toolbar"
      placeholder="试试自定义工具栏按钮…"
    />
    <details class="editor-demo-details">
      <summary>查看当前 HTML</summary>
      <pre class="editor-demo-output">{{ html }}</pre>
    </details>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { Checkbox } from "kui-vue";
import { KEditor, type KEditorProps, type ToolbarEntry } from "@kui-editor/vue";
import "@kui-editor/vue/style.css";

const html = ref<NonNullable<KEditorProps["modelValue"]>>(
  "<p>这是一个<strong>自定义工具栏</strong>示例：内置按钮与自定义按钮可以混排。</p><p>点击「标记已读」插入一段标记，点击「插入时间」写入当前时间，点击「打开链接面板」复用内置链接编辑面板。</p>",
);
const hideToolbar = ref(false);

const toolbar: ToolbarEntry[] = [
  "undo",
  "redo",
  "bold",
  "italic",
  "underline",
  {
    name: "review",
    label: "标记已读",
    group: "custom",
    svgPath: "M5 12.5l4.2 4.2L19 7",
    run: (editor) => {
      editor.chain().focus().insertContent("<p>已复核 ✓</p>").run();
    },
  },
  {
    name: "timestamp",
    label: "插入时间",
    group: "custom",
    icon: "Sparkles",
    run: (editor) => {
      editor.chain().focus().insertContent(`<p>${new Date().toLocaleString()}</p>`).run();
    },
  },
  {
    name: "smartLink",
    label: "打开链接面板",
    group: "custom",
    icon: "Link",
    run: (editor, context) => {
      context.requestLink(editor);
    },
  },
  "link",
  "unlink",
  "clearFormat",
  "fullscreen",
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
