# Ritz Lantern

矩阵无关的随机 Lanczos 谱迹估计库。使用 Node.js 20 或更新版本，依赖随 Node.js 提供。

## 快速开始

```js
import { denseOperator, estimateMany } from './src/index.js';

const operator = denseOperator([[1, 0], [0, 4]]);
console.log(estimateMany(operator, ['identity', 'log'], { steps: 2, probes: 8, seed: 5 }));
```

## 本地验证

```sh
npm run build
node examples/workflows.js diagonal
node examples/workflows.js sparse
node examples/workflows.js breakdown
node examples/workflows.js density
node examples/workflows.js shift
node examples/workflows.js shared
```

输入契约和验证场景见 [PROJECT_SPEC.md](PROJECT_SPEC.md)。
