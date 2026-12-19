<template>
  <div class="editor-demo">
    <div class="editor-demo-actions">
      <Checkbox v-model="hashTrigger">使用 # 触发（会重建编辑器并保留内容）</Checkbox>
      <span class="editor-demo-tip">
        在空段落输入 {{ hashTrigger ? "#" : "@" }} 唤起成员列表；↑/↓ 切换，Enter 或 Tab 插入，Esc 关闭。
      </span>
    </div>
    <KEditor
      v-model="html"
      :mention="mention"
      placeholder="输入 @ 唤起成员列表，例如 @ali 过滤 Alice…"
    />
    <div class="editor-demo-actions">
      <span class="editor-demo-tip">最近选中：{{ selected || "（尚未选择）" }}</span>
    </div>
    <details class="editor-demo-details">
      <summary>查看当前 HTML</summary>
      <pre class="editor-demo-output">{{ html }}</pre>
    </details>
  </div>
</template>
<script setup lang="ts">
import { computed, ref } from "vue";
import { Checkbox } from "kui-vue";
import { KEditor, type EditorMentionItem, type KEditorProps } from "@kui-editor/vue";
import "@kui-editor/vue/style.css";

const people: EditorMentionItem[] = [
  { id: "alice", label: "Alice", description: "alice@example.com" },
  { id: "bob", label: "Bob", description: "bob@example.com" },
  { id: "zhangsan", label: "张三", description: "前端开发" },
  { id: "lisi", label: "李四", description: "设计" },
];

const html = ref<NonNullable<KEditorProps["modelValue"]>>(
  "<p>在下方输入 @ 试试：例如输入 @ali 过滤 Alice，然后按 Enter 或点击列表项插入。</p>",
);
const hashTrigger = ref(false);
const selected = ref("");

const mention = computed<NonNullable<KEditorProps["mention"]>>(() => ({
  char: hashTrigger.value ? "#" : "@",
  items: (query) => {
    const keyword = query.trim().toLowerCase();
    return people.filter(
      (person) =>
        !keyword ||
        person.label.toLowerCase().includes(keyword) ||
        person.id.toLowerCase().includes(keyword),
    );
  },
  onSelect: (item) => {
    selected.value = `${item.label}（${item.id}）`;
  },
}));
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
