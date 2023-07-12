# Vue 3 + TypeScript + Vite +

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

- 执行命令： pnpm create vite vue-best-admin-h5 --template vue-ts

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

- 说明 eslint-plugin-prettier   eslint-config-prettier

prettier：prettier插件的核心代码
eslint-config-prettier：解决ESLint中的样式规范和prettier中样式规范的冲突，以prettier的样式规范为准，使ESLint中的样式规范自动失效
eslint-plugin-prettier：将prettier作为ESLint规范来使用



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


### .eslintrc.js配置的说明

```
root：指定配置文件的根目录，默认为 true，表示该配置文件为根配置文件。
env：设置代码运行的环境，比如浏览器环境、Node.js 环境等。
extends：继承其他 ESLint 配置，可以是一个字符串或数组。比如 "eslint:recommended" 表示继承官方推荐的规则，或者自定义的配置文件路径。
parserOptions：设置解析器选项，比如指定 ECMAScript 版本、支持的语法等。
rules：配置具体的规则，可以是一个数字、字符串或对象。比如 "semi": ["error", "always"] 表示要求语句末尾必须加上分号。
globals：定义全局变量，可以是一个对象，键为变量名，值为布尔值，表示是否允许重写。
plugins：配置插件，可以是一个字符串或数组。用于扩展 ESLint 的功能，例如检查 Vue 组件、TypeScript 语法等。
overrides：针对特定文件的规则覆盖配置。可以是一个数组，每个元素是一个对象，包含 files、rules 和其他配置项。
settings：配置一些特定的设置，用于插件或规则的额外功能。

其中extends配置项的说明如下：

eslint:recommended：该配置项继承了 ESLint 官方推荐的一组规则，包括常见的代码错误和最佳实践。
plugin:vue/vue3-recommended：这是一个 Vue 相关的插件配置项，继承了 Vue 官方推荐的一组规则，用于检查 Vue 3 项目中的代码规范和最佳实践。
plugin:@typescript-eslint/recommended：这是一个 TypeScript 相关的插件配置项，继承了 @typescript-eslint 推荐的一组规则，用于检查 TypeScript 代码的规范和最佳实践。
plugin:prettier/recommended：该配置项启用了与 Prettier 代码格式化工具兼容的 ESLint 规则，以确保代码格式的一致性。

```


-- git commit 提交规范配置
pnpm install -D @commitlint/cli @commitlint/config-conventional  husky

package.json里面的说明
```
"husky": {
  "hooks": {
    "pre-commit": "npm run test", // 可以在commit前执行自定义的命令
    "commit-msg": "commitlint -e $HUSKY_GIT_PARAMS" // 校验commit时添加的描述信息是否符合配置的commit规范
  }
}

```

commitlint.config.js 配置文件
里面的配置项目说明：
rule配置说明:：
rule由name和配置数组组成 如：' name: [0, 'always', 72]'，数组中第一位为level，可选0,1,2，0为disable，1为warning，2为error，
第二位为应用与否，可选always|never，第三位该rule的值。具体配置例子在commitlint.config.js中



提交例子：
git commit -m 'feat: 增加 xxx 功能'
git commit -m 'bug: 修复 xxx 功能'
