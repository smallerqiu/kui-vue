<template>
  <div class="editor-demo">
    <KEditor
      v-model="html"
      :upload="upload"
      accept="image/*"
      :max-size="1024"
      placeholder="点击工具栏「图片」选择图片，或直接粘贴 / 拖入图片…"
      @upload-error="onUploadError"
    />
    <div class="editor-demo-actions">
      <span class="editor-demo-tip">
        模拟上传：延迟 600ms 后返回本地预览地址；单张不超过 1MB，文件名包含 fail 会模拟上传失败。
      </span>
      <Button size="small" @click="reset">重置</Button>
    </div>
    <Alert v-if="errors.length" type="warning" :message="errors.join('；')" />
    <pre class="editor-demo-output">{{ html }}</pre>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { Alert, Button, message } from "kui-vue";
import { KEditor, type KEditorProps } from "@kui-editor/vue";
import "@kui-editor/vue/style.css";

const html = ref<NonNullable<KEditorProps["modelValue"]>>(
  "<p>可以点击工具栏的「图片」，也可以直接粘贴截图或把图片拖进来。</p>",
);
const errors = ref<string[]>([]);

const reasonText: Record<string, string> = {
  accept: "文件类型不支持",
  maxSize: "超过 1MB 限制",
  failed: "上传失败",
};

const upload: NonNullable<KEditorProps["upload"]> = async (file, { signal }) => {
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, 600);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new Error("上传已取消"));
      },
      { once: true },
    );
  });
  if (file.name.toLowerCase().includes("fail")) {
    throw new Error("文件名包含 fail，模拟上传失败");
  }
  return { src: URL.createObjectURL(file), alt: file.name };
};

const onUploadError = (error: { file: File; reason: string; error?: unknown }) => {
  const text = `${error.file.name}：${reasonText[error.reason] ?? error.reason}`;
  errors.value = [text, ...errors.value].slice(0, 3);
  message.warning(text);
};

const reset = () => {
  html.value = "<p>可以点击工具栏的「图片」，也可以直接粘贴截图或把图片拖进来。</p>";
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
