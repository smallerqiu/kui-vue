<template>
  <div class="editor-demo">
    <KEditor
      ref="editorRef"
      v-model="html"
      :toolbar="toolbar"
      :max-length="300"
      placeholder="自定义工具栏示例，最多 300 字…"
      @ready="onReady"
    />
    <div class="editor-demo-actions">
      <Button size="small" @click="focusEnd">聚焦到末尾</Button>
      <Button size="small" @click="appendSignature">追加签名</Button>
      <Button size="small" @click="showJson">读取 JSON</Button>
      <Button size="small" @click="reset">重置</Button>
      <Button size="small" @click="clear">清空</Button>
    </div>
    <pre v-if="json" class="editor-demo-output">{{ json }}</pre>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { Button } from "kui-vue";
import { KEditor, type KEditorHandle, type KEditorProps } from "@kui-editor/vue";
import "@kui-editor/vue/style.css";

const toolbar: KEditorProps["toolbar"] = [
  "undo",
  "redo",
  "bold",
  "italic",
  "underline",
  "strike",
  "heading1",
  "heading2",
  "blockquote",
  "bulletList",
  "orderedList",
  "link",
  "unlink",
  "clearFormat",
  "fullscreen",
];

const html = ref<NonNullable<KEditorProps["modelValue"]>>(
  "<p>这是一个<strong>自定义工具栏</strong>的示例，只保留常用排版按钮。</p>",
);
const json = ref("");
const editorRef = ref<KEditorHandle | null>(null);

const onReady = () => {
  json.value = "";
};
const focusEnd = () => {
  editorRef.value?.focus("end");
};
const appendSignature = () => {
  editorRef.value?.editor?.chain().focus("end").insertContent("<p>—— 来自 KEditor</p>").run();
};
const showJson = () => {
  json.value = JSON.stringify(editorRef.value?.getJSON() ?? {}, null, 2);
};
const reset = () => {
  editorRef.value?.setContent("<p>内容已重置。</p>");
  json.value = "";
};
const clear = () => {
  editorRef.value?.clear();
  json.value = "";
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
.editor-demo-output {
  margin: 0;
  padding: 10px 12px;
  max-height: 220px;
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
