# Ritz Lantern 产品说明

从算子乘法、可复现随机探针和重正交的 Krylov 基构建小型求积，用多探针统计报告迹估计和工作量。

## 输入及运行契约

- 输入为实对称算子 `{size, apply}`。库附带小型密集矩阵和对称稀疏三元组的适配器。外部算子由调用者保证对称。
- 每个种子确定一批 Rademacher 探针；Lanczos 迭代重正交以形成三对角矩阵，计算 Ritz 节点及其首分量权重。
- 同一批求积节点可复用给多个谱函数。报告包括迹估计、探针统计标准误差、算子乘法次数、提前闭合数和最大残差。
- 抽样标准误差描述探针波动；有限迭代深度另有逼近误差。log 要求获得正谱值；spectrumDensity 输出包含两侧无界桶的质量。

## 公开接口

`estimateTrace`, `estimateMany`, `spectrumDensity`, `denseOperator`, `sparseOperator`, `shiftOperator`, `denseTrace`

## 运行场景

### 已知谱的多函数迹

由对角算子生成探针求积，接着在相同 Ritz 节点求多个函数。一次得到迹 11、平方迹 59 和对数迹 log(21)。函数域不支持谱值时明确失败。

`node examples/workflows.js diagonal`

### 稀疏与密集算子统计对照

对同一对称矩阵使用两种存储，接着与密集谱及标准误差比较。同种子结果相符且差异落入示例误差界。非法算子返回值被拒绝。

`node examples/workflows.js sparse`

### 探针子空间提前闭合

对常量缩放算子迭代，接着遇到零残差立即结束当前探针。仅四次算子乘法且迹为 32。无须在闭合子空间继续查询。

`node examples/workflows.js breakdown`

### 估计谱区间质量

建立有限边界及两侧桶，接着累加各桶谱质量。负端和正端各半，合计一。无序边界被拒绝。

`node examples/workflows.js density`

### 移位与函数定义域

求负谱的对数迹，接着平移后再求解。移位后计算 log(3)。原负谱的对数无定义。

`node examples/workflows.js shift`

### 同批复用探针和求积

对相同探针求两个函数，接着核对真实算子查询。两个函数共享查询且固定种子可重复。空函数列表不构成有效估计。

`node examples/workflows.js shared`
