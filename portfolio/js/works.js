let works = [
    {
        image: "assets/stress-portrait.png",
        image_alt:
            "深紫底的直幅圖：上方紫色標題條、三條淺色文字線，下方中間一個亮綠色圓形",
        title: "小型工作室品牌與網站作品整理計畫讓手機平板桌面都能清楚閱讀每一項服務資訊",
        category: "識別練習",
        content:
            "用簡單色彩與字形，練習介紹一間虛構咖啡店。這張直幅教學圖以紫色標題條與亮綠色圓形練習資訊排列。",
        role: "內容整理與前端練習",
        link: "services.html",
        link_name: "了解合作服務",
    },
    {
        image: "assets/stress-landscape.png",
        image_alt:
            "深紫底的橫幅圖：上方紫色標題條，左邊三條淺色文字線，右邊一個亮綠色圓形",
        title: "日常選物網站",
        category: "網站練習",
        content:
            "把商品特色整理成容易閱讀的頁面內容。這張橫幅教學圖以左右並排的幾何圖形練習內容比例。",
        role: "內容整理與前端練習",
        link: "services.html",
        link_name: "了解合作服務",
    },
    {
        image: "assets/work-layout.jpg",
        image_alt:
            "週末河岸市集海報：10 月 17 至 18 日在河岸公園舉辦，下方畫著河岸攤棚與拱橋",
        title: "城市活動版面",
        category: "版面練習",
        content:
            "用標題與留白，整理活動資訊的閱讀順序。這個練習把活動名稱、日期和地點放在海報上方。",
        role: "內容整理與前端練習",
        link: "services.html",
        link_name: "了解合作服務",
    },
    {
        image: "assets/work-web.jpg",
        image_alt:
            "借用的選物店首頁範例：陶杯主視覺旁有購物按鈕，下方並列三張商品卡",
        title: "晨光工作室網站",
        category: "網站練習",
        content: "整理工作室的服務與作品，讓訪客依序讀懂內容。",
        role: "內容整理與前端練習",
        link: "services.html",
        link_name: "了解合作服務",
    },
    {
        image: "assets/work-brand.jpg",
        image_alt: "借用的咖啡包裝示意：暖光下並排著豆袋、紙杯和圓形貼紙",
        title: "日光咖啡攝影",
        category: "攝影練習",
        content: "借用同一份教學素材，練習整理攝影主題與圖片說明。",
        role: "內容整理與前端練習",
        link: "services.html",
        link_name: "了解合作服務",
    },
    {
        image: "assets/work-layout.jpg",
        image_alt: "借用的市集海報：下方畫著橘白攤棚和跨河拱橋",
        title: "街角日常攝影",
        category: "攝影練習",
        content: "這是虛構攝影專案的版面練習，圖片為設計示意而非實拍作品。",
        role: "內容整理與前端練習",
        link: "services.html",
        link_name: "了解合作服務",
    },
];

console.log(works);

let work = works[0];
let html1 = `<article class="work-card">
             <img src="${work.image}" alt="${work.image_alt}"/>
             <p class="work-type">${work.category}</p>
             <h3>${work.title}</h3>
             <p>${work.content}</p>
             <p class="work-role">本人角色：${work.role}</p>
             <a class="primary-link" href="${work.link}">${work.link_name}</a>
            </article>`;

console.log(html1);

let categories = ["全部"];
let hash = {};

let html = "";
works.forEach((work, workIndex) => {
    html += `<article class="work-card">
             <img src="${work.image}" alt="${work.image_alt}"/>
             <p class="work-type">${work.category}</p>
             <h3>${work.title}</h3>
             <p>${work.content}</p>
             <p class="work-role">本人角色：${work.role}</p>
             <a class="primary-link" href="${work.link}">${work.link_name}</a>
            </article>`;

    if (!hash[work.category]) {
        categories.push(work.category);
        hash[work.category] = true;
    }
});

// 初始化卡片頁面
const workCard = document.querySelector("#work-container");
workCard.innerHTML = html;

// 初始化分類選單
const categoryContainer = document.querySelector("#category-container");
let isActive = "";
let cateActiveName = "全部";

// 分類標籤渲染
const renderCategory = () => {
    let cateHtml = "";
    categories.forEach((cate, cateIndex) => {
        isActive = cate == cateActiveName ? "active" : "";
        cateHtml += `<span class="${isActive}">${cate}</span>`;
    });
    categoryContainer.innerHTML = cateHtml;
};

// 事件綁定
// 點到哪個標籤，該標籤就會變黃
categoryContainer.addEventListener("click", (e) => {
    let dom = e.target;
    if ((dom.tagName.toString.toUpperCase = "SPAN")) {
        cateActiveName = dom.textContent;
    }

    renderCategory();
});

renderCategory();
