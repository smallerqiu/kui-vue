<template>
  <div class="editor-demo">
    <div class="editor-demo-actions">
      <Checkbox v-model="readOnly">只读</Checkbox>
      <Checkbox v-model="disabled">禁用</Checkbox>
      <Checkbox v-model="english">英文文案（en-US）</Checkbox>
      <span class="editor-demo-tip">只读时隐藏工具栏，禁用时保留工具栏但不可操作</span>
    </div>
    <KEditor
      v-model="html"
      :read-only="readOnly"
      :disabled="disabled"
      :locale="english ? 'en-US' : 'zh-CN'"
      :show-count="true"
      placeholder="切换上面的状态试试…"
    />
    <pre class="editor-demo-output">{{ html }}</pre>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { Checkbox } from "kui-vue";
import { KEditor, type KEditorProps } from "@kui-editor/vue";
import "@kui-editor/vue/style.css";

const readOnly = ref(false);
const disabled = ref(false);
const english = ref(false);
const html = ref<NonNullable<KEditorProps["modelValue"]>>(
  '<p>这是一段<strong>初始内容</strong>，可以切换只读、禁用与语言。</p><ul><li><p>只读：隐藏工具栏，内容不可编辑</p></li><li><p>禁用：工具栏置灰，所有按钮不可用</p></li></ul>',
);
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
