---
layout: post
title: Android Lint入门指南
date: 2026-01-22
pin: 3
---

## Android Lint

Android Lint是代码编辑器(IDE)--Android Studio自带的**静态代码检查工具**，专门针对Android定制了检查规则，可以检查出很多Android特有的代码缺陷，如硬编码字符串、未使用的资源、主线程执行网络操作等。

> 静态代码分析器，能在不运行代码的情况下检查代码错误，找出编译器无法发现的问题。



## 运行Android Lint

开发过程中经常性的检查编写的代码是否存在问题是个很好的习惯，我们可以在功能模块完成后准备提交测试前自己主动运行Lint，做到尽早发现问题尽早解决问题。

在代码编写过程中，Lint在编辑器右侧会**主动高亮**显示问题代码行。

![](D:\微信公众号\QQ图片20260111124246.png)

如图所示我们的TAG没有被使用过，右侧显示了黄色的**短横线**，鼠标移上去可以看到更多的问题描述，如“Property TAG is nerver used”。

| 颜色          | 含义                                                         | 对应 Lint 严重级别        |
| ------------- | ------------------------------------------------------------ | ------------------------- |
| 🔴 红色        | 错误（Error） 如编译错误、严重 Lint 问题（`abortOnError = true` 时会阻断构建） | `error`                   |
| 🟡 黄色        | 警告（Warning） 常见 Lint 警告，如性能、可用性、国际化等问题 | `warning`                 |
| 🔵 蓝色 / 绿色 | 信息性提示（Info）或弱警告 如拼写建议、冗余代码、命名风格等  | `informational` / `usage` |
| ⚪ 灰色小点    | 书签、断点、版本控制修改标记等（非 Lint）                    | —                         |

除了编辑器主动警告以外我们也可以手动查看项目中所有的潜在问题，在IDE中选择**Analyze**->**Inspect Code...**菜单项（高版本为**Code**->**Inspect Code...**菜单项）手动运行Android Lint。

#### Android Studio 4.1.1 截图示例：

![](D:\微信公众号\QQ图片20260111123559.png)

### Android Studio Otter|2025.2.1截图示例：

![](D:\微信公众号\QQ图片20260111124113.png)

​													

点击**Inspect Code**...选项就可以打开一个叫【**Specify Inspection Scope**】的对话框，它用来指定检查范围。

- Whole Project：整个工程
- Module xxxxxx：模块
- File 'xxxxxx'：某个文件
- Custom scope：自定义范围

![](D:\微信公众号\SpecifyInspectionScope.png)

除了使用IDE中选项执行Android Lint，还可以使用gradle命令来进行Lint检查。

```shell
./gradlew lint
```

执行结果如下（这里是检查了两个module）

![](D:\微信公众号\capture_20260121160724186.png)



## 检查项示例

### 硬编码（HardcodeText）

![](D:\微信公众号\Lint_Hardcode.png)



### 未使用的资源（UnusedResources）

![](D:\微信公众号\Lint_UnusedResource.png)



### 冗余/无效的布局嵌套（UselessParent/NestedWeights）

![](D:\微信公众号\Lint_Useless_Parent.png)



## 生成报告

Android Lint报告位置一般**默认**位置：

1.HTML格式报告

```text
app/build/reports/lint-results.html
```

2.XML格式报告

```text
app/build/reporst/lint-results.xml
```



不同构建变体的报告，如：

```text
./gradlew lintDebug
./gradlew lintRelease
```

输出位置：

```text
app/build/reports/lint-results-debug.html
app/build/reports/lint-results-release.html
```



一般实践中我们会在Android Studio 终端下直接打开输出的html，配合浏览器直接查阅定位问题。