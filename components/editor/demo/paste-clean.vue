<template>
  <div class="editor-demo">
    <div class="editor-demo-actions">
      <Checkbox v-model="enabled">启用粘贴清洗</Checkbox>
      <Button size="small" @click="pasteDirty">模拟粘贴外部脏 HTML</Button>
      <Button size="small" @click="pasteClean">模拟粘贴普通 HTML</Button>
      <Button size="small" @click="clear">清空</Button>
    </div>
    <KEditor
      :key="String(enabled)"
      ref="editorRef"
      v-model="html"
      :paste-clean="enabled"
      placeholder="点击上方按钮模拟粘贴，或直接从网页复制内容粘贴到这里…"
    />
    <span class="editor-demo-tip">
      脏 HTML 包含 script、javascript: 链接、data: 图片、内联颜色与 font-weight 样式；开启清洗后会丢弃
      script 与危险链接、把样式转成 strong / em / u 等标记并提升图片为独立块。
    </span>
    <pre class="editor-demo-output">{{ html }}</pre>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { Button, Checkbox } from "kui-vue";
import { KEditor, type KEditorHandle, type KEditorProps } from "@kui-editor/vue";
import "@kui-editor/vue/style.css";

const dirtyHtml =
  '<div style="font-family: Arial"><span style="color: rgb(255, 0, 0); font-size: 20px">外部复制的内容：</span><b style="font-weight: 700">加粗文字</b> <i>斜体</i> <a href="javascript:alert(1)" onclick="alert(2)">危险链接</a> <a href="https://k-ui.cn" target="_blank">安全链接</a><img src="/favicon.png" alt="favicon" onerror="alert(3)"><img src="data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=" alt="bad"><script>alert(1)<' + '/script></div>';
const cleanHtml = "<p>这是一段<strong>正常 HTML</strong>，会被完整保留。</p>";

const enabled = ref(true);
const html = ref<NonNullable<KEditorProps["modelValue"]>>("<p></p>");
const editorRef = ref<KEditorHandle | null>(null);

const dispatchPaste = (content: string) => {
  const editor = editorRef.value?.editor;
  if (!editor) return;
  editor.commands.focus();
  const event = new Event("paste", { bubbles: true, cancelable: true });
  Object.defineProperty(event, "clipboardData", {
    value: {
      types: ["text/html"],
      files: [],
      getData: (type: string) => (type === "text/html" ? content : ""),
    },
  });
  editor.view.dom.dispatchEvent(event);
};
const pasteDirty = () => dispatchPaste(dirtyHtml);
const pasteClean = () => dispatchPaste(cleanHtml);
const clear = () => {
  editorRef.value?.clear();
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
.editor-demo-output {
  margin: 0;
  padding: 10px 12px;
  max-height: 180px;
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
