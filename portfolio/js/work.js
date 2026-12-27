console.log("works live!");

// const 宣告常數 | let 宣告變數
const title = document.querySelector("#main11 h1");
console.log(title);
// querySelector 查找文本上的文件(單一/第一個)

/** if判斷式
 * 1 true
 * 0 false
 * -1 true
 * 'a' true
 * 3 > 1 true
 */

if (title) {
    console.log(title.textContent);
} else {
    console.log("title 找不到");
}

/** 常數title 找不到東西，後面執行title.textContent會噴錯卡住。
 * 為避免後面程式無法運行，前面寫if處理可能的噴錯
 */

// function 宣告函數
// function sayHi() {
//     title.textContent = "Hello";
// }

// 箭頭函數 (通常用常數來宣告)
const sayHi = () => {
    if (!title) {
        console.log("title 找不到");
        return;
    }
    // return 觸發時會中止函數
    title.textContent = "Hello";

    // return !title ? console.log("title 找不到") : (title.textContent = "Hello");
    // 三元判斷式
};

// querySelectorAll 查找文本上的文件(所有相同名稱)，並包裝成陣列
const h3titles = document.querySelectorAll(".work-card h3");
console.log(h3titles);
console.log(typeof h3titles);

// [] 為陣列符號，從0開始
console.log(h3titles[0]);

h3titles.forEach((h3) => {
    console.log(h3);
});

console.log("----保留有[攝影]的副標題----");
const subtitles = document.querySelectorAll(".work-card h3");
console.log(subtitles);

let keyword = "攝影";
keyword = "網站";
let matchSubtitles = [];
if (subtitles && subtitles.length > 0) {
    subtitles.forEach((subtitle, subindex) => {
        let content = subtitle.textContent;
        let isMatch = content.includes(keyword);
        console.log(`第${subindex + 1}筆: ${isMatch}`);

        if (isMatch) {
            // subtitle.textContent += "OK";
            matchSubtitles.push(subtitle);
        }
    });
} else {
    console.log("沒有抓到副標題");
}

console.log(matchSubtitles);

matchSubtitles.forEach((subtitle, subindex) => {
    let content = `${subtitle.textContent}OK`;
    subtitle.textContent = content;
});

console.log("----保留有[攝影]的副標題----");
