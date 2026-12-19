<template>
  <div class="editor-demo">
    <div class="editor-demo-actions">
      <Checkbox v-model="dark">强制暗色（theme="dark"）</Checkbox>
      <Checkbox v-model="light">强制亮色（theme="light"）</Checkbox>
      <span class="editor-demo-tip">
        都不勾选时跟随 kui 的 [theme-mode="dark"] 继承主题；切换后可打开颜色面板、链接面板检查对比度。
      </span>
    </div>
    <KEditor
      v-model="html"
      :theme="theme"
      :toolbar="toolbar"
      placeholder="切换主题试试…"
    />
  </div>
</template>
<script setup lang="ts">
import { computed, ref } from "vue";
import { Checkbox } from "kui-vue";
import { KEditor, type KEditorProps, type ToolbarEntry } from "@kui-editor/vue";
import "@kui-editor/vue/style.css";

const html = ref<NonNullable<KEditorProps["modelValue"]>>(
  '<p>这是一段包含<strong>加粗</strong>、<em>斜体</em>、<span style="color: rgb(207, 34, 46)">彩色文字</span>与 <a href="https://k-ui.cn">链接</a> 的内容。</p><blockquote><p>暗色主题下工具栏、链接面板、调色板与 @提及弹层都应保持清晰对比度。</p></blockquote><pre><code class="language-javascript">const theme = "dark";\nconsole.log(theme);</code></pre>',
);
const dark = ref(false);
const light = ref(false);
const theme = computed<"light" | "dark" | undefined>(() =>
  light.value ? "light" : dark.value ? "dark" : undefined,
);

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
  "link",
  "unlink",
  "codeBlock",
  "fullscreen",
];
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
  gap: 12px;
}
.editor-demo-tip {
  color: var(--kui-color-text-secondary, #666);
  font-size: 12px;
  line-height: 1.6;
}
</style>
