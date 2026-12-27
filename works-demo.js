console.log('works run!');

// const 常數宣告，關鍵字(程式語言預設已經使用的名稱)
const title = document.querySelector('#main2 h1');
console.log(title);
console.log(typeof title);

if (title) {
    console.log(title.textContent);
} else {
    console.log('沒有抓到')
}


// #main h1 {}

// const h3title = document.querySelector('.work-card h3');
// console.log(h3title);

// document.querySelectorAll 回傳陣列(Array)
const h3titles = document.querySelectorAll('.work-card h3');
console.log(h3titles);

// 取得第一筆 h3
console.log(h3titles[0])


function sayHi() {
    if (title) {
        title.textContent = 'Hello!';
    } else {
        console.log('沒有抓到')
    }
}

console.log('end!');

console.log('----保留有[攝影]的副標題----')
/**
 * 保留有[攝影]的副標題
 * 1. 抓出所有副標題
 * 2. 比對副標題有沒有符合
 * 3. 符合的存到另外一個陣列變數
 */

// 1. 抓出所有副標題
const subtitles = document.querySelectorAll('.work-card h3');
// 設定關鍵字變數, let 可以重新給值
let keyword = '攝影';
keyword = '網站'
// 有 subtitles 而且(&&) subtitles 陣列有東西
if (subtitles && subtitles.length > 0) {
    // 2. 比對副標題有沒有符合
    subtitles.forEach(function (subtitle, subindex) {
        let content = subtitle.textContent;
        let isMatch = content.includes(keyword);
        console.log(`第 ${subindex + 1} 筆:${isMatch}`)
        // 3. 符合的存到另外一個陣列變數
    })
} else {
    console.log('沒有抓到副標題')
}


console.log('----保留有[攝影]的副標題----')