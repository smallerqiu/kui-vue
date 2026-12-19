<template>
  <div class="editor-demo">
    <KEditor
      ref="editorRef"
      v-model="html"
      :max-length="5000"
      show-count
      placeholder="试试表格操作栏、代码块语言选择与全屏…"
    />
    <div class="editor-demo-actions">
      <Button size="small" @click="restore">恢复示例内容</Button>
      <span class="editor-demo-tip">
        光标放入表格会出现表格操作栏；放入代码块会出现语言选择；工具栏最后是全屏按钮。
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
  '<h2>季度 OKR 复盘</h2><p>这是一段包含 <strong>加粗</strong>、<em>斜体</em>、<code>行内代码</code> 与 <a href="https://k-ui.cn" title="KUI">链接</a> 的说明。</p><blockquote><p>把光标放进表格或代码块，会出现对应的上下文操作栏。</p></blockquote><table><tbody><tr><th><p>目标</p></th><th><p>负责人</p></th><th><p>状态</p></th></tr><tr><td><p>编辑器内核</p></td><td><p>KUI</p></td><td><p>已完成</p></td></tr><tr><td><p>Vue / React 外壳</p></td><td><p>KUI</p></td><td><p>验证中</p></td></tr></tbody></table><pre><code class="language-javascript">function greet(name) {\n  const total = 1 + 2;\n  console.log("Hello, " + name, total);\n}</code></pre><ul><li><p>表格支持下方插入行、右侧插入列、删除行 / 列与删除表格</p></li><li><p>代码块支持语言切换与语法高亮</p></li></ul>';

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
