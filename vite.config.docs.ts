import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import path from "path";
import { defineConfig } from "vite";
import VueRouter from "vue-router/vite";
import banner from "./plugins/banner/index.ts";
import vueMarkdown from "./plugins/markdown/index.ts";

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const isProd = mode === "production";
  console.log("isProd:", isProd);
  return {
    define: {
      // VITE_APP_VERSION: 111,
    },
    server: {
      port: 7005,
    },
    plugins: [
      VueRouter({
        routesFolder: ["src/views"],
        extensions: [".tsx"],
        watch: command === "serve",
      }),
      vueMarkdown(),
      vueJsx(),
      vue({
        include: [/\.vue/, /\.md$/],
      }),
      banner(),
    ],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./"),
        "kui-vue": path.resolve(import.meta.dirname, "./components"),
        // 文档站本身不安装 Yjs；指向本地 link 的编辑器依赖，保证优化后只有一份实例。
        yjs: path.resolve(
          import.meta.dirname,
          "../kui-editor/packages/core/node_modules/yjs/dist/yjs.mjs",
        ),
        "y-protocols/awareness": path.resolve(
          import.meta.dirname,
          "../kui-editor/packages/core/node_modules/y-protocols/awareness.js",
        ),
        // vue: `http://localhost:7005/js/vue/vue.esm-browser${isProd ? ".prod" : ""}.js`,
        // "kui-icons": `${import.meta.env.VITE_APP_IMPORT_URL}/js/kui-icons.esm.js`,
      },
      // 本地 link 的 @kui-editor/vue 有自己的 node_modules，共享 Yjs 相关依赖避免多实例。
      dedupe: ["yjs", "y-protocols", "lib0", "@tiptap/core", "@tiptap/pm"],
      extensions: [".js", ".ts", ".jsx", ".tsx", ".json", ".vue", "md"],
    },
    css: { preprocessorMaxWorkers: 0 },
    build: {
      outDir: "docs",
      sourcemap: false,
      minify: "terser",
      terserOptions: { maxWorkers: 1 },
      reportCompressedSize: false,
      rollupOptions: {
        output: {
          entryFileNames: "js/[name]-[hash].js",
          chunkFileNames: "js/[name]-[hash].js",
          assetFileNames: (assetInfo) => {
            if (assetInfo.names.some((name) => name.endsWith(".css"))) {
              return "css/[name]-[hash][extname]";
            }
            if (assetInfo.names.some((name) => /\.(png|jpe?g|gif|svg|webp|avif|ico)$/.test(name))) {
              return "img/[name]-[hash][extname]";
            }
            if (assetInfo.names.some((name) => /\.(woff2?|eot|ttf|otf)$/.test(name))) {
              return "fonts/[name]-[hash][extname]";
            }
            return "assets/[name]-[hash][extname]";
          },
          manualChunks(id) {
            if (!id.includes("/node_modules/")) return;

            // 只匹配 node_modules 后的真实包路径。不能直接判断 id.includes("kui-vue")，
            // 因为项目目录本身就叫 kui-vue，会把所有第三方依赖都塞进同一个 chunk。
            const packagePath = id.split("/node_modules/").at(-1) || "";
            if (packagePath.startsWith("kui-icons/")) return "ui-icons";
            if (packagePath.startsWith("@vue/compiler-sfc/")) return "sfc-compiler";
            if (packagePath.startsWith("@vue/compiler-")) return "vue-compiler";
            if (packagePath.startsWith("sucrase/")) return "demo-transpiler";
            if (packagePath.startsWith("vue/") || packagePath.startsWith("@vue/")) return "vue";
            if (packagePath.startsWith("vue-router/") || packagePath.startsWith("pinia/"))
              return "vue-vendor";
            if (packagePath.startsWith("dayjs/")) return "dayjs";
            return "vendor";
          },
        },
      },
    },
    optimizeDeps: {
      include: ["yjs", "y-protocols/awareness"],
      // @kui-editor/* 是本地 link 包：把 Tiptap / ProseMirror 从预构建中排除，
      // 让外壳与 core 引用同一份源码模块，避免优化分块内嵌副本导致多实例（ProseMirror 双重类）。
      exclude: [
        "vue",
        "kui-vue",
        "@vue/compiler-sfc",
        "@tiptap/core",
        "@tiptap/pm",
        "@tiptap/vue-3",
        "@tiptap/react",
        "@tiptap/starter-kit",
        "@tiptap/extensions",
        "@tiptap/suggestion",
        "@tiptap/extension-collaboration",
        "@tiptap/extension-collaboration-caret",
        "@tiptap/extension-color",
        "@tiptap/extension-highlight",
        "@tiptap/extension-image",
        "@tiptap/extension-list",
        "@tiptap/extension-mention",
        "@tiptap/extension-table",
        "@tiptap/extension-text-align",
        "@tiptap/extension-text-style",
        "prosemirror-changeset",
        "prosemirror-commands",
        "prosemirror-dropcursor",
        "prosemirror-gapcursor",
        "prosemirror-history",
        "prosemirror-inputrules",
        "prosemirror-keymap",
        "prosemirror-model",
        "prosemirror-schema-list",
        "prosemirror-state",
        "prosemirror-tables",
        "prosemirror-transform",
        "prosemirror-view",
        "y-prosemirror",
      ],
    },
  };
});
