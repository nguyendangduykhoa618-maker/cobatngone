// Thay đổi nội dung búc thư ở đây
var letterContent ="Gửi baonghii,

Vậy là một quá trình ôn thi sắp kết thúc rồi, tui muốn viết mấy dòng này tại đây vì đã thử tự quay video bản thân mà không biết nói gì nên thông cảm nhen🥴

. Tuy thời gian vừa qua không dài nhưng cũng không ngắn, nhưng bà đã cố hết sức ròi🤗

. Kết quả có ra sao, TRY YOUR BEST, bởi tui tin bà làm được. Chắc thầy đều chỉ cho bà mọi mẹo làm bài rồi, nhưng mà tui có mẹo này hay nè: Là nhớ ngủ sớm cho tỉnh táo á nhen tình yêu!!! Và phải luôn bình tĩnh và thoải mái!

. Good luck tomorrow, whatever the result is, i do believe you will not regret it!!!.😼💪


*P/s: không giỏi ăn nói nên phải viết ra"

// Tốc độ viết chữ. Số càng nhỏ tốc độ càng nhanh. 50 là tốc độ khá phù hợp
durationWrite = 50 

// Hiệu ứng gõ chữ

function effectWrite () {
    var boxLetter = document.querySelector(".letterContent")
    letterContentSplited = letterContent.split("")
    
    letterContentSplited.forEach((val, index) => {
        setTimeout(() => {
            boxLetter.innerHTML += val    
        }, durationWrite* index)
    })
}

window.addEventListener("load", () => {
    setTimeout(() => {
        document.querySelector(".container").classList.add("active")
    }, 500)
})

var openBtn = document.querySelector(".openBtn")
openBtn.addEventListener("click", () => {
    document.querySelector(".cardValentine").classList.add("active")
    document.querySelector(".container").classList.add("close")
})

var cardValentine = document.querySelector(".cardValentine")

cardValentine.addEventListener("click", () => {
    cardValentine.classList.toggle("open")

    if(cardValentine.className.indexOf("open") != -1) {
        setTimeout(effectWrite, 500)
    } else {
        setTimeout(() => {
            document.querySelector(".letterContent").innerHTML = ""
        }, 1000)
    }
})