<template>
  <div class="editor-demo">
    <KEditor
      ref="editorRef"
      v-model="html"
      placeholder="试试文字颜色、背景色、对齐、缩进、任务列表与分割线…"
    />
    <div class="editor-demo-actions">
      <Button size="small" @click="restore">恢复示例内容</Button>
      <span class="editor-demo-tip">
        选中文字点击「文字颜色 / 背景颜色」打开调色板；工具栏还包含对齐、缩进、任务列表与分割线。
      </span>
    </div>
    <details class="editor-demo-details">
      <summary>查看当前 HTML</summary>
      <pre class="editor-demo-output">{{ html }}</pre>
    </details>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { Button } from "kui-vue";
import { KEditor, type KEditorHandle, type KEditorProps } from "@kui-editor/vue";
import "@kui-editor/vue/style.css";

const initialHtml =
  '<h2>排版增强示例</h2><p>选中文字后点击工具栏的<strong>文字颜色</strong>或<strong>背景颜色</strong>按钮打开调色板，再点色块即可应用；「默认」可清除颜色。</p><ul><li><p>任务列表：点击工具栏的清单按钮，勾选左侧复选框</p></li><li><p>缩进与对齐：光标放在段落或列表项中，点击对齐 / 缩进按钮</p></li><li><p>分割线：在段末点击分割线按钮</p></li></ul><p>试着选中这段文字，改成红色文字或黄色背景。</p>';

const html = ref<NonNullable<KEditorProps["modelValue"]>>(initialHtml);
const editorRef = ref<KEditorHandle | null>(null);

const restore = () => {
  editorRef.value?.setContent(initialHtml);
};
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
  gap: 8px;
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
