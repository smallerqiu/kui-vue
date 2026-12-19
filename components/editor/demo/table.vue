<template>
  <div class="editor-demo">
    <KEditor ref="editorRef" v-model="html" placeholder="点击表格或代码块，试试上下文操作栏…" />
    <div class="editor-demo-actions">
      <Button size="small" @click="restore">恢复示例内容</Button>
      <span class="editor-demo-tip">
        光标放入表格会显示 10 个表格操作按钮（上下/左右插入、删行/列、合并、拆分、表头、删除表格），拖动列边框可调整列宽；放入代码块可切换语言并点击「复制代码」。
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
  '<h2>表格与代码块</h2><p>把光标放进单元格，用鼠标拖拽选中多个单元格后点击「合并单元格」；点击合并后的单元格可「拆分单元格」。</p><table><tbody><tr><th><p>模块</p></th><th><p>负责人</p></th><th><p>状态</p></th></tr><tr><td><p>编辑器内核</p></td><td><p>KUI</p></td><td><p>已完成</p></td></tr><tr><td><p>Vue / React 外壳</p></td><td><p>KUI</p></td><td><p>验证中</p></td></tr><tr><td><p>文档与示例</p></td><td><p>KUI</p></td><td><p>待开始</p></td></tr></tbody></table><p>代码块支持语言切换与一键复制：</p><pre><code class="language-typescript">type MentionItem = { id: string; label: string };\nexport function filterUsers(items: MentionItem[], query: string) {\n  return items.filter((item) => item.label.includes(query));\n}</code></pre>';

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
