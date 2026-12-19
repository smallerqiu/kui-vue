<template>
  <div class="editor-demo">
    <KEditor
      v-model="html"
      :ai="ai"
      placeholder="选中文字后点击工具栏的 AI 写作，或取消选区让 AI 按前文续写…"
    />
    <div class="editor-demo-actions">
      <Button size="small" @click="restore">恢复示例内容</Button>
      <span class="editor-demo-tip">
        点击工具栏「AI 写作」打开面板；要求中包含 error 会模拟生成失败；生成中可点击「取消」中断请求。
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
import { KEditor, type KEditorProps } from "@kui-editor/vue";
import "@kui-editor/vue/style.css";

const initialHtml =
  "<p>选中这段文字再点击 AI 写作，生成结果会替换当前选区。</p><p>如果不选中任何文字，AI 会根据光标前后的上下文在光标处续写。</p>";

const html = ref<NonNullable<KEditorProps["modelValue"]>>(initialHtml);

const ai: NonNullable<KEditorProps["ai"]> = {
  prompt: "请润色这段文字",
  write: async (request) => {
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(resolve, 900);
      request.signal.addEventListener(
        "abort",
        () => {
          clearTimeout(timer);
          reject(new Error("生成已取消"));
        },
        { once: true },
      );
    });
    if (request.prompt.includes("error")) {
      throw new Error("模拟生成失败");
    }
    if (request.selection.trim()) {
      return `${request.prompt}：${request.selection.trim()}`;
    }
    const context = request.before.slice(-24) || "空白文档";
    return `${request.prompt}：\n承接上文「${context}」生成的新段落。`;
  },
};

const restore = () => {
  html.value = initialHtml;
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
