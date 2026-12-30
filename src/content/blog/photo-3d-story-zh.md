---
title: '十幾年前換掉的研究題目，現在做出來了'
description: '2010 年左右，我想研究「上傳一張照片，就變成有立體感的影片」，後來換了題目。這篇回頭看當時的相關研究、卡住的地方，以及現在為什麼做得出來。'
pubDate: 2026-12-22
cover: '/images/blog/photo-3d-cover.jpg'
category: 'Engineering & Insights'
lang: 'zh'
draft: false
---

2010 年左右，我在研究所的電腦圖學研究室找題目。那時看立體照片或影片要戴 3D 眼鏡，而我想做的是：**上傳一張照片，就直接變成一支有 3D 感的影片。**

## 當時卡在哪裡

直接處理這件事的論文不多，只能找延伸的相關研究來讀。問題一個接一個：

- 怎麼取得照片裡的物件？
- 怎麼知道物件的距離和深度？
- 要做到這些，當時的做法多半得用攝影機拍攝，或另外做 3D 建模。

算深度需要的數學和 Matlab 實作，也不是我擅長的。最後我換了題目：用 Unity 做一套第一人稱 3D 導覽系統，研究它能不能提高學習意願或成效。

## 那時候，研究走到哪裡

下面是我回頭整理的相關研究，不代表當年都讀過。

| 年份 | 研究 | 做到什麼 | 限制 |
| --- | --- | --- | --- |
| 1997 | Horry、Anjyo、Arai，[Tour into the Picture](https://www.cs.princeton.edu/courses/archive/spr01/cs598b/papers/horry97.pdf)（SIGGRAPH） | 用一張圖做出鏡頭走進畫面的動畫 | 場景結構要靠人手在介面上標 |
| 2005 | Hoiem、Efros、Hebert，[Automatic Photo Pop-up](https://dhoiem.cs.illinois.edu/projects/popup/)（SIGGRAPH） | 全自動把照片分成地面、天空、直立面，像立體書一樣折起來 | 只有粗略的幾何，作者也說明並非每張照片都適用 |
| 2009 | Saxena、Sun、Ng，[Make3D](https://www.cs.cornell.edu/~asaxena/reconstruction3d/)（IEEE TPAMI） | 用機器學習從單張照片推測 3D 結構 | 論文測試的 588 張網路照片中，64.9% 得到大致正確的模型 |
| 2010 | Liu、Gould、Koller，[Single Image Depth Estimation from Predicted Semantic Labels](https://users.cecs.anu.edu.au/~sgould/papers/cvpr10-depth.pdf)（CVPR） | 先判斷畫面裡是什麼（天空、地面…），再估深度 | 重點在深度估計，離一個能直接用的工具還有距離 |

方向早就有了。缺的是一個隨便丟一張照片都夠可靠的深度估計。

## 十幾年後

AI 的進步讓我覺得，這件事現在做得出來了。結果是 [photo-3d](https://photo-3d.vercel.app)：

- **距離和深度：** 用預先訓練好的 [Depth Anything V2](https://arxiv.org/abs/2406.09414) 估計相對遠近，直接在瀏覽器裡跑。
- **物件：** 不需要先把物件切出來，渲染時依照每個像素的深度決定誰擋住誰。
- **鏡頭移動後露出的空白：** 用周圍的背景推測填補。
- **不戴眼鏡的立體感：** 讓鏡頭緩慢移動，靠近景和遠景的位移差。

<video controls playsinline preload="metadata" poster="/images/blog/photo-3d-cover.jpg" src="/videos/photo-3d-promo.mp4" style="width:100%;border-radius:12px"></video>

## 還沒解決的部分

當年的問題沒有全部消失。模型給的是相對遠近，它不知道高架橋的橋墩是一根直的石柱：「主體厚度」開太高，橋墩就會扭，要自己調回來。背後被擋住的地方，也只能用猜的。

## 回頭看

當年換題目是合理的決定。這次能做出來，主要是深度估計從「要自己推導」變成「有現成模型可以用」。剩下的工作是工程：讓畫面沒有破綻。這部分寫在[第一篇](/blog/photo-3d-parallax-zh/)。
