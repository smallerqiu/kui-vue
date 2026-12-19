<template>
  <div class="editor-demo">
    <div class="editor-demo-actions">
      <span class="editor-demo-tip">
        两个编辑器共享同一个 Y.Doc 与 Awareness：在任一侧输入或移动光标（显示远程用户标签）都会实时同步。
      </span>
    </div>
    <div class="editor-demo-grid">
      <div class="editor-demo-pane">
        <div class="editor-demo-label">{{ network.peers[0].user.name }}</div>
        <KEditor
          :collab="collabA"
          placeholder="在这里输入，右侧会同步…"
          @ready="onFirstReady"
        />
      </div>
      <div class="editor-demo-pane">
        <div class="editor-demo-label">{{ network.peers[1].user.name }}</div>
        <KEditor :collab="collabB" placeholder="或者在这里输入…" />
      </div>
    </div>
    <div class="editor-demo-actions">
      <Button size="small" @click="seed">重新写入初始内容</Button>
    </div>
  </div>
</template>
<script setup lang="ts">
import { onBeforeUnmount } from "vue";
import { Button } from "kui-vue";
import {
  KEditor,
  createLocalCollabNetwork,
  type Editor,
  type KEditorProps,
} from "@kui-editor/vue";
import "@kui-editor/vue/style.css";

const initialHtml =
  "<h2>协同编辑示例</h2><p>左侧输入一段文字，右侧会实时出现；移动光标可以看到对方的远程光标标签。</p><p>两个编辑器共享同一个 Yjs 文档，撤销栈也由 Yjs 协同管理。</p>";

const network = createLocalCollabNetwork([
  { name: "你", color: "#54a9ff" },
  { name: "同事", color: "#37c27e" },
]);

const collabA: NonNullable<KEditorProps["collab"]> = {
  document: network.peers[0].document,
  awareness: network.peers[0].awareness,
  user: network.peers[0].user,
};
const collabB: NonNullable<KEditorProps["collab"]> = {
  document: network.peers[1].document,
  awareness: network.peers[1].awareness,
  user: network.peers[1].user,
};

let firstEditor: Editor | null = null;
let seeded = false;

const onFirstReady = (editor: Editor) => {
  firstEditor = editor;
  if (seeded) return;
  seeded = true;
  editor.commands.setContent(initialHtml);
};

const seed = () => {
  firstEditor?.commands.setContent(initialHtml);
};

onBeforeUnmount(() => {
  network.destroy();
});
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
.editor-demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 12px;
}
.editor-demo-pane {
  display: grid;
  gap: 6px;
}
.editor-demo-label {
  color: var(--kui-color-text-secondary, #666);
  font-size: 12px;
  font-weight: 500;
}
</style>
