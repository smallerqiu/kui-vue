<template>
  <div class="editor-demo">
    <div class="editor-demo-actions">
      <Checkbox v-model="enabled">启用 Markdown 快捷输入</Checkbox>
      <Button size="small" @click="clear">清空</Button>
      <span class="editor-demo-tip">切换开关会重建编辑器（该属性在创建时读取）</span>
    </div>
    <KEditor
      :key="String(enabled)"
      v-model="html"
      :markdown-shortcuts="enabled"
      placeholder="在空段落输入 # 标题、**粗体**、[文字](https://k-ui.cn)，或输入 ```js 后接空格创建代码块"
    />
    <ul class="editor-demo-tips">
      <li>
        块级：<code># </code> / <code>## </code> / <code>&gt; </code> / <code>- </code> /
        <code>1. </code> / 三个反引号加 <code>js </code> / <code>---</code>
      </li>
      <li>
        行内：<code>**粗体**</code> / <code>*斜体*</code> / <code>~~删除线~~</code> /
        <code>++下划线++</code> / 反引号包裹行内代码
      </li>
      <li>链接与图片：<code>[KUI](https://k-ui.cn)</code> / <code>![logo](/favicon.png)</code></li>
    </ul>
    <pre class="editor-demo-output">{{ html }}</pre>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { Button, Checkbox } from "kui-vue";
import { KEditor, type KEditorProps } from "@kui-editor/vue";
import "@kui-editor/vue/style.css";

const enabled = ref(true);
const html = ref<NonNullable<KEditorProps["modelValue"]>>("<p></p>");

const clear = () => {
  html.value = "<p></p>";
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
}
.editor-demo-tips {
  margin: 0;
  padding-left: 18px;
  color: var(--kui-color-text-secondary, #666);
  font-size: 12px;
  line-height: 1.8;
}
.editor-demo-tips code {
  padding: 1px 4px;
  border-radius: 4px;
  background: var(--kui-color-bg-component, #f7f8fa);
  font-size: 12px;
}
.editor-demo-output {
  margin: 0;
  padding: 10px 12px;
  max-height: 160px;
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
