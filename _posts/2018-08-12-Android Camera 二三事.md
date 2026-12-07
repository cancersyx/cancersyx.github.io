---
layout: post
title: Android Camera 二三事
date: 2018-08-12
---

相机是每一个Android手机都带有的系统应用，而应用商店中更有许多相机类的应用。本篇文章会介绍Android中关于相机的一些内容。

## 一、基础使用-Intent

![](/assets/img/android-camera/640.jpg)



![](/assets/img/android-camera/641.jpg)

仅仅使用了一个 Intent 就实现了调用系统相机应用。但是这种方式获取的图片仅仅是一个缩略图，它的图片大小和图片质量都是比较低的。下面我们来学习一下如何获取高质量完整的相机拍摄出来的图片。



## 二、获取完整高质量图片

获取高质量完整图片的思路就是将相机拍摄好后的图片保存到我们的本地中，如SD卡上，然后再从本地读取图片显示在我们的界面上。

![](/assets/img/android-camera/642.jpg)

![](/assets/img/android-camera/643.jpg)



## 三、实现自定义相机

经过前面的两个基础步骤，我们已经对相机的一些开发和使用有了一定的认识。但是这还是远远不够的。实际应用开发中仅仅使用系统相机有时并不能满足我们产品的需求，这个时候我们就会自定义一款相机。下面就是自定义相机的一些步骤。

### 3.1 创建Camera对象

```java
Camera camera = Camera.open();
```

除了上面的Camera.open()，我们也可以使用Camera.open(int)来指定打开第几个相机。

### 3.2 使用SurfaceView来创建预览

![](/assets/img/android-camera/644.jpg)

需要实现SurfaceHolder.Callback接口，并且实现下面的方法来控制SurfaceView不同生命周期的变化。

![](/assets/img/android-camera/645.webp)

### 3.3 相机与 SurfaceView 关联起来

![](/assets/img/android-camera/646.webp)

Android调用相机过程相关基础点基本就是这些了。