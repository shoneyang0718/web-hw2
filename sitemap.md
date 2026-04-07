# ani.gamer.com.tw Sitemap

以下為依據首頁可見導覽與主要連結整理的網站地圖（Mermaid）：

```mermaid
flowchart TD
    A[ani.gamer.com.tw / 首頁]

    A --> B[節目與排程]
    A --> C[作品內容]
    A --> D[主題推薦區塊]
    A --> E[動畫頻道]
    A --> F[資訊與社群]
    A --> G[會員與服務]
    A --> H[App 下載]

    B --> B1[本季新番 /seasonal.php?c=*]
    B --> B2[週期表]
    B --> B3[依更新日排列]

    C --> C1[作品詳情 /animeRef.php?sn=*]
    C1 --> C2[播放頁 /animeVideo.php?sn=*]

    D --> D1[近期熱播]
    D --> D2[新上架]
    D --> D3[檔期/主題特輯]

    E --> E1[頻道列表 /publisherList.php?p=*]

    F --> F1[相關新聞 gnn.gamer.com.tw]
    F --> F2[熱門話題 forum.gamer.com.tw]

    G --> G1[服務條款 /animeRule.php]
    G --> G2[合作提案 user.gamer.com.tw/help/tellus.php]

    H --> H1[Apple App Store]
    H --> H2[Google Play]
```

## 備註
- 此 sitemap 依首頁可見區塊與連結型態整理，屬於資訊架構草圖。
- 若要做完整爬站版 sitemap，可再加入登入後頁面與搜尋、篩選等動態路由。
