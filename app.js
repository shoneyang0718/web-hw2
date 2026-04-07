const titleImageMap = {
  "安逸領主的愉快領地防衛～用生產系魔術將無名村改造成最強要塞都市～": "https://p2.bahamut.com.tw/B/ACG/c/70/0000144870.JPG",
  "進擊的巨人 The Final Season": "https://p2.bahamut.com.tw/B/ACG/c/74/0000106374.JPG",
  "名偵探柯南": "https://p2.bahamut.com.tw/B/ACG/c/78/0000016478.JPG",
  "關於我轉生變成史萊姆這檔事 第三季": "https://p2.bahamut.com.tw/B/ACG/c/14/0000128514.JPG",
  "地獄模式 ～喜歡挑戰特殊成就的玩家在廢設定的異世界成為無雙～": "https://p2.bahamut.com.tw/B/ACG/c/84/0000142684.JPG",
  "相反的你和我": "https://p2.bahamut.com.tw/B/ACG/c/07/0000142507.JPG",
  "葬送的芙莉蓮 第二季": "https://p2.bahamut.com.tw/B/ACG/c/47/0000141647.JPG",
  "Dr.STONE 新石紀": "https://p2.bahamut.com.tw/B/ACG/c/94/0000102494.JPG",
  "工作細胞": "https://p2.bahamut.com.tw/B/ACG/c/88/0000093488.JPG",
  "孤獨搖滾！": "https://p2.bahamut.com.tw/B/ACG/c/50/0000115950.JPG",
  "SPY×FAMILY 間諜家家酒": "https://p2.bahamut.com.tw/B/ACG/c/96/0000120396.JPG",
  "歡迎來到實力至上主義的教室": "https://p2.bahamut.com.tw/B/ACG/c/88/0000088688.JPG",
  "夜櫻家大作戰": "https://p2.bahamut.com.tw/B/ACG/c/01/0000129301.JPG",
  "鑽石王牌": "https://p2.bahamut.com.tw/B/ACG/c/53/0000061653.JPG",
  "出租女友": "https://p2.bahamut.com.tw/B/ACG/c/03/0000109203.JPG",
  "終末起點": "https://p2.bahamut.com.tw/B/ACG/c/86/0000141986.JPG",
  "電影 K-ON！輕音部": "https://p2.bahamut.com.tw/B/ACG/c/52/0000040552.JPG",
  "為美好的世界獻上祝福！紅傳說": "https://p2.bahamut.com.tw/B/ACG/c/51/0000090551.JPG",
  "賭博默示錄 破戒錄篇": "https://p2.bahamut.com.tw/B/ACG/c/03/0000043403.JPG",
  "青之壬生浪 第二季 芹澤暗殺篇": "https://p2.bahamut.com.tw/B/ACG/c/39/0000147239.JPG",
  "DARK MOON: 月之神壇": "https://p2.bahamut.com.tw/B/ACG/c/48/0000141448.JPG",
  "高校！奇面組": "https://p2.bahamut.com.tw/B/ACG/c/21/0000147821.JPG",
  "紫雲寺家的兄弟姊妹": "https://p2.bahamut.com.tw/B/ACG/c/73/0000137873.JPG",
  "女朋友 and 女朋友": "https://p2.bahamut.com.tw/B/ACG/c/23/0000114623.JPG",
  "青梅竹馬的戀愛喜劇無法成立": "https://p2.bahamut.com.tw/B/ACG/c/09/0000144609.JPG",
  "Re：從零開始的異世界生活 新編集版": "https://p2.bahamut.com.tw/B/ACG/c/86/0000109286.JPG",
  "守護甜心": "https://p2.bahamut.com.tw/B/ACG/c/23/0000021623.JPG",
  "真珠美人魚 Pure": "https://p2.bahamut.com.tw/B/ACG/c/28/0000149528.JPG",
  "道別的早晨就用約定之花點綴吧": "https://p2.bahamut.com.tw/B/ACG/c/88/0000090088.JPG",
  "新哆啦A夢": "https://p2.bahamut.com.tw/B/ACG/c/03/0000140603.JPG",
  "神八小妹不可怕": "https://p2.bahamut.com.tw/B/ACG/c/04/0000142204.JPG",
  "SI-VIS：英雄之聲": "https://p2.bahamut.com.tw/B/ACG/c/16/0000147116.JPG",
  "成為悲劇元兇的最強異端，最後頭目女王為了人民犧牲奉獻 第二季": "https://p2.bahamut.com.tw/B/2KU/90/6394466683af60e8dd06d816401y5oq5.JPG",
  "百鬼夜行抄": "https://p2.bahamut.com.tw/B/2KU/07/f03fec9d23f45e8acc6a77326c1y5p75.JPG",
  "木頭風紀委員和迷你裙 JK 的故事": "https://p2.bahamut.com.tw/B/2KU/98/9063deb299f66679c2689f44e81y5m65.JPG",
  "異世界悠閒農家 2": "https://p2.bahamut.com.tw/B/2KU/99/570724458bbee5bedbb87560b01y5m75.JPG",
  "MAO 摩緒": "https://p2.bahamut.com.tw/B/2KU/60/a2ae5926762fee322c00868e0f1y5l45.JPG",
  "茉莉花同學的好感度壞得很徹底": "https://p2.bahamut.com.tw/B/2KU/59/f23c12cb1e8c5e30202ddf76561y5l35.JPG",
  "GHOST CONCERT : 失落之歌": "https://p2.bahamut.com.tw/B/2KU/23/94f4da148e0c4afed2da860a011y58z5.JPG",
  "魔法姊妹露露特莉莉": "https://p2.bahamut.com.tw/B/2KU/20/bfebad59d19ee95b7ca491a8891y58w5.JPG",
  "鑽石王牌 act2 第二季": "https://p2.bahamut.com.tw/B/2KU/58/d52a9b4bd9c2f96970b8243bfa1y5l25.JPG",
  "杖與劍的魔劍譚 Season 2": "https://p2.bahamut.com.tw/B/2KU/57/a24b52379e202984775cb642761y5l15.JPG",
  "主播女孩重度依賴": "https://p2.bahamut.com.tw/B/2KU/50/bcd5af9cf338f8c2e11f71d5151y5ku5.JPG",
  "楠木邸的神明庭院": "https://p2.bahamut.com.tw/B/2KU/49/b1f2a32597dde41ffc24e2e8f51y5kt5.JPG",
  "春夏秋冬代行者 春之舞": "https://p2.bahamut.com.tw/B/2KU/48/664c9fa383ae3f4e29a54af15c1y5ks5.JPG",
  "朱音落語": "https://p2.bahamut.com.tw/B/2KU/47/01449ae3f0e59440f37a23e8671y5kr5.JPG",
  "容易對付的惡魔大人": "https://p2.bahamut.com.tw/B/2KU/43/7e7333d5025bcc52ccdd4b76521y5kn5.JPG",
  "黃泉使者": "https://p2.bahamut.com.tw/B/2KU/41/caa0291af4c40ef10568c218601y5kl5.JPG",
};

const fallbackImages = Object.values(titleImageMap);

const hotItems = [
  ["安逸領主的愉快領地防衛～用生產系魔術將無名村改造成最強要塞都市～", "2026/01", "共12集", "170.7萬", "NEW"],
  ["進擊的巨人 The Final Season", "2020/12", "共29集", "1968.4萬", "雙語"],
  ["名偵探柯南", "1996/01", "共986集", "2415.5萬", "連載中"],
  ["關於我轉生變成史萊姆這檔事 第三季", "2024/04", "共24集", "2211.4萬", "雙語"],
  ["地獄模式 ～喜歡挑戰特殊成就的玩家在廢設定的異世界成為無雙～", "2026/01", "共12集", "140萬", "NEW"],
  ["相反的你和我", "2026/01", "共12集", "142.8萬", "免費"],
  ["葬送的芙莉蓮 第二季", "2026/01", "共12集", "307萬", "熱門"],
  ["Dr.STONE 新石紀", "2019/07", "共24集", "977.4萬", "熱門"],
  ["工作細胞", "2018/07", "共14集", "614.3萬", "雙語"],
  ["孤獨搖滾！", "2022/10", "共12集", "943.9萬", "熱門"],
  ["SPY×FAMILY 間諜家家酒", "2022/04", "共25集", "1968.6萬", "雙語"],
  ["歡迎來到實力至上主義的教室", "2017/07", "共12集", "667.8萬", "熱門"],
  ["夜櫻家大作戰", "2024/04", "共27集", "298.3萬", "熱門"],
  ["鑽石王牌", "2013/10", "共75集", "76.4萬", "雙語"],
  ["出租女友", "2020/07", "共12集", "442.3萬", "熱門"],
  ["終末起點", "2025/04", "共12集", "87.8萬", "NEW"],
];

const newItems = [
  ["電影 K-ON！輕音部", "04/03", "共1集", "17.3萬", "NEW"],
  ["為美好的世界獻上祝福！紅傳說", "04/03", "共1集", "45.3萬", "NEW"],
  ["賭博默示錄 破戒錄篇", "04/03", "共20集", "3.2萬", "連載中"],
  ["青之壬生浪 第二季 芹澤暗殺篇", "03/28", "共14集", "4萬", "NEW"],
  ["DARK MOON: 月之神壇", "03/28", "共12集", "13.1萬", "NEW"],
  ["高校！奇面組", "03/28", "共12集", "2萬", "NEW"],
  ["紫雲寺家的兄弟姊妹", "03/25", "共12集", "106.2萬", "NEW"],
  ["女朋友 and 女朋友", "03/25", "共12集", "191.3萬", "雙語"],
  ["青梅竹馬的戀愛喜劇無法成立", "03/25", "共12集", "45.4萬", "NEW"],
  ["Re：從零開始的異世界生活 新編集版", "03/24", "共26集", "499.7萬", "雙語"],
  ["守護甜心", "03/24", "共51集", "39.1萬", "經典"],
  ["真珠美人魚 Pure", "03/24", "共39集", "61.8萬", "經典"],
  ["道別的早晨就用約定之花點綴吧", "03/23", "共1集", "24.6萬", "電影"],
  ["新哆啦A夢", "03/23", "共2000+集", "1023萬", "長青"],
  ["神八小妹不可怕", "03/23", "共12集", "5.4萬", "NEW"],
  ["SI-VIS：英雄之聲", "03/23", "共12集", "6.6萬", "NEW"],
];

const allItems = hotItems.concat(newItems);
const itemByTitle = new Map(allItems.map((item) => [item[0], item]));

const featureItems = [
  ["成為悲劇元兇的最強異端，最後頭目女王為了人民犧牲奉獻 第二季", "第1集", "統計中", "NEW"],
  ["百鬼夜行抄", "第1集", "2986", "UP"],
  ["木頭風紀委員和迷你裙 JK 的故事", "第1集", "1.8萬", "NEW"],
  ["異世界悠閒農家 2", "第1集", "1萬", "NEW"],
  ["MAO 摩緒", "第1集", "1萬", "HOT"],
  ["茉莉花同學的好感度壞得很徹底", "第1集", "3萬", "UP"],
  ["GHOST CONCERT : 失落之歌", "第1集", "7461", "NEW"],
  ["魔法姊妹露露特莉莉", "第1集", "5831", "NEW"],
  ["鑽石王牌 act2 第二季", "第1集", "2萬", "HOT"],
  ["杖與劍的魔劍譚 Season 2", "第12.5集", "4萬", "UP"],
  ["主播女孩重度依賴", "第1集", "3.7萬", "NEW"],
  ["楠木邸的神明庭院", "第1集", "3.5萬", "NEW"],
  ["春夏秋冬代行者 春之舞", "第2集", "6.7萬", "UP"],
  ["朱音落語", "第1集", "2.3萬", "NEW"],
  ["容易對付的惡魔大人", "第1集", "3.7萬", "NEW"],
  ["黃泉使者", "第1集", "7萬", "HOT"],
];

const channelLogos = [
  ["木棉花", "https://i2.bahamut.com.tw/anime/muse-logo.png"],
  ["Ani-One", "https://i2.bahamut.com.tw/anime/ani-one-logo.png"],
  ["Aniplus", "https://i2.bahamut.com.tw/anime/aniplus-logo.png"],
  ["羚邦", "https://i2.bahamut.com.tw/anime/joyup-logo.png"],
  ["霹靂", "https://i2.bahamut.com.tw/anime/pili_logo.png"],
  ["回歸線", "https://i2.bahamut.com.tw/anime/tropics_logo.png"],
  ["華藝", "https://i2.bahamut.com.tw/anime/skydigient-logo.png"],
  ["曼迪", "https://i2.bahamut.com.tw/anime/dragon-art-logo.png"],
  ["威望", "https://i2.bahamut.com.tw/anime/pw-logo.png"],
  ["tammedia", "https://i2.bahamut.com.tw/anime/tammedia.png"],
];

const topicSections = [
  {
    title: "四月新番開播，趁連假一起補番",
    items: [
      "Re：從零開始的異世界生活 新編集版",
      "歡迎來到實力至上主義的教室",
      "關於我轉生變成史萊姆這檔事 第三季",
      "Dr.STONE 新石紀",
      "夜櫻家大作戰",
      "鑽石王牌",
      "出租女友",
      "終末起點",
    ],
  },
  {
    title: "心跳特輯，那些桃花運滿點的主角們",
    items: [
      "紫雲寺家的兄弟姊妹",
      "女朋友 and 女朋友",
      "青梅竹馬的戀愛喜劇無法成立",
      "歡迎來到實力至上主義的教室",
      "出租女友",
      "Re：從零開始的異世界生活 新編集版",
      "守護甜心",
      "真珠美人魚 Pure",
    ],
  },
  {
    title: "科普特輯，奇怪的知識增加了！",
    items: [
      "工作細胞",
      "Dr.STONE 新石紀",
      "道別的早晨就用約定之花點綴吧",
      "新哆啦A夢",
      "神八小妹不可怕",
      "SI-VIS：英雄之聲",
      "葬送的芙莉蓮 第二季",
      "進擊的巨人 The Final Season",
    ],
  },
  {
    title: "反差魅力，外表柔弱卻戰力爆棚",
    items: [
      "葬送的芙莉蓮 第二季",
      "SPY×FAMILY 間諜家家酒",
      "孤獨搖滾！",
      "關於我轉生變成史萊姆這檔事 第三季",
      "地獄模式 ～喜歡挑戰特殊成就的玩家在廢設定的異世界成為無雙～",
      "夜櫻家大作戰",
      "鑽石王牌",
      "終末起點",
    ],
  },
  {
    title: "五月新番，無法忽視的矚目新作！",
    items: [
      "安逸領主的愉快領地防衛～用生產系魔術將無名村改造成最強要塞都市～",
      "地獄模式 ～喜歡挑戰特殊成就的玩家在廢設定的異世界成為無雙～",
      "DARK MOON: 月之神壇",
      "高校！奇面組",
      "青之壬生浪 第二季 芹澤暗殺篇",
      "紫雲寺家的兄弟姊妹",
      "女朋友 and 女朋友",
      "青梅竹馬的戀愛喜劇無法成立",
    ],
  },
  {
    title: "回憶補番，經典動畫一次追完",
    items: [
      "名偵探柯南",
      "新哆啦A夢",
      "守護甜心",
      "真珠美人魚 Pure",
      "進擊的巨人 The Final Season",
      "工作細胞",
      "鑽石王牌",
      "道別的早晨就用約定之花點綴吧",
    ],
  },
];

function cardTemplate(item, idx) {
  const [title, date, episodes, views, badge] = item;
  const image = titleImageMap[title] || fallbackImages[idx % fallbackImages.length];
  return `
    <article class="anime-card">
      <div class="thumb">
        <img loading="lazy" src="${image}" alt="${title}" />
        <span class="badge">${badge}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${title}</h3>
        <div class="card-meta">${date} | ${episodes}</div>
        <div class="card-views">👁 ${views}</div>
      </div>
    </article>
  `;
}

function landscapeCardTemplate(item, idx) {
  const [title, ep, views, badge] = item;
  const image = titleImageMap[title] || fallbackImages[idx % fallbackImages.length];
  return `
    <article class="landscape-card">
      <img src="${image}" alt="${title}" loading="lazy" />
      <div class="landscape-overlay">
        <span class="badge">${badge}</span>
        <h3>${title}</h3>
        <p>${ep} ・ 👁 ${views}</p>
      </div>
    </article>
  `;
}

function renderCards(selector, items) {
  const container = document.getElementById(selector);
  container.innerHTML = items.map((item, idx) => cardTemplate(item, idx + selector.length)).join("");
}

function renderFeatureStrip() {
  const featureGrid = document.getElementById("featureGrid");
  featureGrid.innerHTML = featureItems.map((item, idx) => landscapeCardTemplate(item, idx)).join("");
}

function renderChannelBubbles() {
  const el = document.getElementById("channelBubbles");
  el.innerHTML = channelLogos
    .map(
      (item) => `
      <article class="logo-chip">
        <img loading="lazy" src="${item[1]}" alt="${item[0]}" />
        <span>${item[0]}</span>
      </article>
    `
    )
    .join("");
}

function renderTopicSections() {
  const wrap = document.getElementById("topicSections");
  wrap.innerHTML = topicSections
    .map((section, sectionIdx) => {
      const sectionItems = section.items.map((name) => {
        const found = itemByTitle.get(name);
        return found || [name, "2026/01", "共12集", "-", "NEW"];
      });
      return `
        <section class="content-section wrap">
          <div class="section-head compact">
            <h2>${section.title}</h2>
          </div>
          <div class="card-grid">
            ${sectionItems.map((item, idx) => cardTemplate(item, idx + sectionIdx * 2)).join("")}
          </div>
        </section>
      `;
    })
    .join("");
}

document.getElementById("mainTabs").addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;
  document.querySelectorAll(".nav-tab").forEach((tab) => tab.classList.remove("is-active"));
  target.classList.add("is-active");
});

document.getElementById("searchBtn").addEventListener("click", () => {
  const keyword = document.getElementById("searchInput").value.trim();
  if (!keyword) {
    renderCards("hotGrid", hotItems);
    renderCards("newGrid", newItems);
    return;
  }

  const filteredHot = hotItems.filter((item) => item[0].includes(keyword));
  const filteredNew = newItems.filter((item) => item[0].includes(keyword));
  renderCards("hotGrid", filteredHot.length ? filteredHot : hotItems);
  renderCards("newGrid", filteredNew.length ? filteredNew : newItems);
});

renderFeatureStrip();
renderCards("hotGrid", hotItems);
renderCards("newGrid", newItems);
renderChannelBubbles();
renderTopicSections();
