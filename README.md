# Vue 3 + TypeScript + Vite

This template should help get you started developing with Vue 3 and TypeScript in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

## Recommended IDE Setup

- [VS Code](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur) + [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin).

## Type Support For `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin) to make the TypeScript language service aware of `.vue` types.

If the standalone TypeScript plugin doesn't feel fast enough to you, Volar has also implemented a [Take Over Mode](https://github.com/johnsoncodehk/volar/discussions/471#discussioncomment-1361669) that is more performant. You can enable it by the following steps:

1. Disable the built-in TypeScript Extension
   1. Run `Extensions: Show Built-in Extensions` from VSCode's command palette
   2. Find `TypeScript and JavaScript Language Features`, right click and select `Disable (Workspace)`
2. Reload the VSCode window by running `Developer: Reload Window` from the command palette.


### 初始化过程

- 执行命令： pnpm create vite office-app --template vue-ts

```
pnpm i eslint   -D // eslint安装 tips: eslint must be install in Devdependdence, else lint-staged will be error by cannot found.
pnpm i eslint-plugin-vue -D //eslint插件
pnpm i @typescript-eslint/eslint-plugin --D // ts格式
pnpm i @typescript-eslint/parser --D
pnpm i eslint-plugin-prettier -D // 格式插件

上面的这些依赖 对应的文件是： .eslintrc.js

```js

```
pnpm init prettier -D
pnpm i eslint-config-prettier -D

上面的这些依赖对应：.prettierrc.js  文件
```js

- 上面这些对应的命令
```
"lint": "eslint src --fix --ext .ts,.tsx,.vue,.js,.jsx",
"prettier": "prettier --write ."

```



### 错误问题
vite..config.ts中 Cannot find module 'path' or its corresponding type declarations
ts中引入path模块出错
Cannot find module 'path' or its corresponding type declarations.
- 解决

```
// 第一步
pnpm install @types/node -D

// 第二步 在tsconfig.json中添加

"compilerOptions": {
	"types": [
      "node"
    ]
}

第三步
关闭vsCode，重新打开

```

### prettierrc.cjs 和 vscode 安装的 prettier 格式化报错问题  （或者是 .json格式，或者是 .cjs格式）
https://segmentfault.com/q/1010000042298464

### 代码格式报错
tslint如何禁用错误“声明了someVariable，但从不读取其值” 类似下面的错误
```
'myVariable' is declared but its value is never read.
```
新的解决方案
首先，在tsconfig.json中关闭noUnusedLocals：
```
{
  "compilerOptions": {
    "noUnusedLocals": false,
  }
}
```

### 代码规范问题
把package.json里面的： "type": "module", 去掉了  默认是 commonjs
如果不去的话 忽略掉icode里面的 代码格式校验 .eslintrc.js 不生效





### 参考资料
vite 拆分打包
- https://juejin.cn/post/7044909781227667470
