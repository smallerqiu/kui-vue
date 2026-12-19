<template>
  <div class="editor-demo">
    <KEditor
      ref="editorRef"
      v-model="html"
      :toolbar="toolbar"
      :upload="upload"
      :max-size="2048"
      @upload-error="onUploadError"
      placeholder="点击图片可设置对齐、宽度、替代文本与说明；也可以上传新图片…"
    />
    <div class="editor-demo-actions">
      <Button size="small" @click="restore">恢复示例内容</Button>
      <span class="editor-demo-tip">
        点击文档中的图片打开设置栏；上传时显示占位卡，点击「取消」可中断，文件名包含 fail 会模拟失败并可重试。
      </span>
    </div>
    <Alert v-if="errors.length" type="warning" :message="errors.join('；')" />
    <details class="editor-demo-details">
      <summary>查看当前 HTML</summary>
      <pre class="editor-demo-output">{{ html }}</pre>
    </details>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { Alert, Button } from "kui-vue";
import { KEditor, type KEditorHandle, type KEditorProps, type ToolbarEntry } from "@kui-editor/vue";
import "@kui-editor/vue/style.css";

const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160"><rect width="320" height="160" fill="#e8f3ff"/><text x="160" y="88" font-family="sans-serif" font-size="18" text-anchor="middle" fill="#54a9ff">KUI Editor</text></svg>';
const sampleSrc = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

const initialHtml = `<p>点击下面的图片可打开设置栏，调整对齐、宽度、替代文本与说明。</p><figure class="k-editor-image" data-align="center"><img src="${sampleSrc}" alt="示例图片"><figcaption>示例图片说明</figcaption></figure><p>上传新图片时会出现进度占位卡：可取消，文件名包含 fail 会模拟失败并可重试或移除。</p>`;

const toolbar: ToolbarEntry[] = [
  "undo",
  "redo",
  "bold",
  "italic",
  "underline",
  "textColor",
  "backgroundColor",
  "alignLeft",
  "alignCenter",
  "alignRight",
  "taskList",
  "bulletList",
  "orderedList",
  "link",
  "unlink",
  "image",
  "clearFormat",
  "fullscreen",
];

const html = ref<NonNullable<KEditorProps["modelValue"]>>(initialHtml);
const errors = ref<string[]>([]);
const editorRef = ref<KEditorHandle | null>(null);

const upload: NonNullable<KEditorProps["upload"]> = (file, { signal, onProgress }) =>
  new Promise((resolve, reject) => {
    let percent = 0;
    const tick = setInterval(() => {
      percent = Math.min(90, percent + 15);
      onProgress?.(percent);
    }, 150);
    const done = setTimeout(() => {
      clearInterval(tick);
      if (file.name.toLowerCase().includes("fail")) {
        reject(new Error("文件名包含 fail，模拟上传失败"));
        return;
      }
      onProgress?.(100);
      resolve({ src: URL.createObjectURL(file), alt: file.name });
    }, 1000);
    signal.addEventListener(
      "abort",
      () => {
        clearInterval(tick);
        clearTimeout(done);
        reject(new Error("上传已取消"));
      },
      { once: true },
    );
  });

const onUploadError = (error: { file: File; reason: string }) => {
  const text = `${error.file.name}：${error.reason === "failed" ? "上传失败" : error.reason}`;
  errors.value = [text, ...errors.value].slice(0, 3);
};

const restore = () => {
  editorRef.value?.setContent(initialHtml);
  errors.value = [];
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
