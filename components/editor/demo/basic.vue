<template>
  <div class="editor-demo">
    <KEditor
      v-model="html"
      placeholder="请输入内容…"
      :max-length="2000"
      show-count
      @change="onChange"
    />
    <div class="editor-demo-actions">
      <Button size="small" @click="fillSample">填入示例</Button>
      <Button size="small" @click="clear">清空</Button>
      <span class="editor-demo-tip">@change 文本长度：{{ changedLength }}</span>
    </div>
    <pre class="editor-demo-output">{{ html }}</pre>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { Button } from "kui-vue";
import { KEditor, type EditorChangePayload, type KEditorProps } from "@kui-editor/vue";
import "@kui-editor/vue/style.css";

const sampleHtml =
  '<h2>KEditor 富文本编辑器</h2><p>支持 <strong>加粗</strong>、<em>斜体</em>、<u>下划线</u>、<s>删除线</s>、<code>行内代码</code> 与 <a href="https://k-ui.cn">链接</a>。</p><ul><li><p>有序列表与无序列表</p></li><li><p>引用、分割线与表格</p></li></ul><blockquote><p>左侧工具栏可以完成大部分排版。</p></blockquote>';

const html = ref<NonNullable<KEditorProps["modelValue"]>>(sampleHtml);
const changedLength = ref(0);

const onChange = (_value: KEditorProps["modelValue"], payload: EditorChangePayload) => {
  changedLength.value = payload.text.length;
};
const fillSample = () => {
  html.value = sampleHtml;
};
const clear = () => {
  html.value = "";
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
