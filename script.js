// ==================================================
// NHẠC 🎵
// ==================================================

const music =
    document.getElementById("music");

const musicBtn =
    document.getElementById("musicBtn");

let musicPlaying = false;


musicBtn.addEventListener("click", async () => {

    try {

        if (musicPlaying) {

            music.pause();

            musicBtn.textContent = "🎵";

            musicPlaying = false;

        } else {

            await music.play();

            musicBtn.textContent = "🔊";

            musicPlaying = true;

        }

    }

    catch (error) {

        showToast(
            "Hãy bấm lại nút nhạc để phát 🎵"
        );

    }

});



// ==================================================
// CHUYỂN TRANG
// ==================================================

function openPage(pageId) {

    const pages =
        document.querySelectorAll(".page");


    pages.forEach(page => {

        page.classList.add("hidden");

    });


    const targetPage =
        document.getElementById(pageId);


    if (targetPage) {

        targetPage.classList.remove("hidden");

    }


    window.scrollTo({
        top:0,
        behavior:"instant"
    });

}



// ==================================================
// VỀ TRANG CHỦ
// ==================================================

function goHome() {

    openPage("homePage");

}



// ==================================================
// DỮ LIỆU KỶ NIỆM
// ==================================================

const memories = [

    {
        date:"📅 18/04/2025",

        title:"Ngày đầu tiên",

        text:
        "Một ngày nhỏ nhưng lại trở thành một phần rất đẹp trong câu chuyện của chúng ta. ❤️",

        image:"anh1.jpg"
    },


    {
        date:"📅 20/06/2025",

        title:"Một ngày đáng nhớ",

        text:
        "Hôm đó hai đứa đã cùng nhau trải qua rất nhiều chuyện. Nghĩ lại vẫn thấy vui. 💕",

        image:"anh2.jpg"
    },


    {
        date:"📅 12/08/2025",

        title:"Thanh xuân của chúng ta",

        text:
        "Có những khoảnh khắc bình thường thôi nhưng sau này nhìn lại lại thấy thật quý giá.",

        image:"anh3.jpg"
    },


    {
        date:"📅 18/04/2026",

        title:"Thêm một kỷ niệm",

        text:
        "Mong rằng sau này chúng ta vẫn có thể tạo thêm thật nhiều trang như thế này. 💖",

        image:"anh4.jpg"
    },


    {
        date:"📅 25/04/2026",

        title:"Kỷ niệm thứ 5",

        text:
        "Một khoảnh khắc nhỏ nhưng chắc chắn sẽ luôn được nhớ đến. ❤️",

        image:"anh5.jpg"
    },


    {
        date:"📅 10/05/2026",

        title:"Kỷ niệm thứ 6",

        text:
        "Thêm một ngày nữa được lưu lại trong cuốn album của chúng ta. 💕",

        image:"anh6.jpg"
    },


    {
        date:"📅 22/05/2026",

        title:"Kỷ niệm thứ 7",

        text:
        "Có những ngày không cần điều gì đặc biệt, chỉ cần ở bên nhau là đủ vui rồi. 💗",

        image:"anh7.jpg"
    },


    {
        date:"📅 15/06/2026",

        title:"Kỷ niệm thứ 8",

        text:
        "Một trang nữa được viết vào câu chuyện của chúng ta. 🌸",

        image:"anh8.jpg"
    },


    {
        date:"📅 20/07/2026",

        title:"Kỷ niệm thứ 9",

        text:
        "Nhìn lại những khoảnh khắc này mới thấy chúng ta đã có thật nhiều kỷ niệm. ❤️",

        image:"anh9.jpg"
    },


    {
        date:"📅 18/08/2026",

        title:"Kỷ niệm thứ 10",

        text:
        "Và đây là trang thứ 10. Mong rằng cuốn sách này sẽ còn rất nhiều trang phía sau. 💖",

        image:"anh10.jpg"
    }

];


let memoryIndex = 0;



// ==================================================
// HIỂN THỊ KỶ NIỆM
// ==================================================

function renderMemory() {

    const memory =
        memories[memoryIndex];


    const date =
        document.getElementById("memoryDate");

    const title =
        document.getElementById("memoryTitle");

    const text =
        document.getElementById("memoryText");

    const image =
        document.getElementById("memoryPhoto");

    const counter =
        document.getElementById("memoryCounter");

    const dots =
        document.getElementById("memoryDots");


    date.textContent =
        memory.date;


    title.textContent =
        memory.title;


    text.textContent =
        memory.text;


    counter.textContent =
        `Trang ${memoryIndex + 1} / ${memories.length}`;


    image.style.display = "block";

    image.src =
        memory.image;


    image.onerror = function() {

        this.style.display = "none";

    };


    dots.innerHTML = "";


    memories.forEach(
        (_, index) => {

            const dot =
                document.createElement("span");


            dot.className =
                "dot";


            if(index === memoryIndex){

                dot.classList.add("active");

            }


            dot.addEventListener(
                "click",
                () => {

                    goMemory(index);

                }
            );


            dots.appendChild(dot);

        }
    );

}



// ==================================================
// CHUYỂN KỶ NIỆM
// ==================================================

function changeMemory(step) {

    memoryIndex =
        (
            memoryIndex +
            step +
            memories.length
        )
        %
        memories.length;


    renderMemory();

}



// ==================================================
// ĐẾN KỶ NIỆM CỤ THỂ
// ==================================================

function goMemory(index) {

    memoryIndex =
        index;


    renderMemory();

}



// ==================================================
// DỮ LIỆU CÂU CHÚC
// ==================================================

const wishes = [

    {
        date:"💌 Trang 01",

        title:"Gửi em ❤️",

        text:
        "Chúc em luôn vui vẻ và luôn giữ được nụ cười thật đẹp của mình."
    },


    {
        date:"💌 Trang 02",

        title:"Một lời chúc nhỏ",

        text:
        "Mong rằng mỗi ngày của em đều có thật nhiều niềm vui và những điều tốt đẹp."
    },


    {
        date:"💌 Trang 03",

        title:"Điều anh mong",

        text:
        "Anh mong em luôn mạnh mẽ, tự tin và đạt được những điều mà em mong muốn."
    },


    {
        date:"💌 Trang 04",

        title:"Một ngày thật vui",

        text:
        "Chúc em có một ngày thật đặc biệt, thật nhiều tiếng cười và thật nhiều hạnh phúc."
    },


    {
        date:"💌 Trang 05",

        title:"Một chút yêu thương",

        text:
        "Dù sau này có bao nhiêu chuyện xảy ra, anh vẫn mong em luôn được bình an và vui vẻ."
    },


    {
        date:"💌 Trang 06",

        title:"Điều tốt đẹp",

        text:
        "Mong những điều tốt đẹp nhất sẽ luôn tìm đến em."
    },


    {
        date:"💌 Trang 07",

        title:"Một lời nhắn",

        text:
        "Hãy luôn là chính mình và đừng quên rằng em luôn xứng đáng với những điều tốt đẹp."
    },


    {
        date:"💌 Trang 08",

        title:"Ngày mai",

        text:
        "Mong ngày mai của em sẽ tốt hơn hôm nay, và ngày sau nữa lại tốt hơn ngày mai."
    },


    {
        date:"💌 Trang 09",

        title:"Cảm ơn em",

        text:
        "Cảm ơn em vì đã trở thành một phần thật đặc biệt trong những năm tháng thanh xuân này."
    },


    {
        date:"💌 Trang 10",

        title:"Trang cuối ❤️",

        text:
        "Chúc em luôn hạnh phúc, luôn mỉm cười và có thật nhiều những kỷ niệm đẹp phía trước. ❤️"
    }

];


let wishIndex = 0;



// ==================================================
// HIỂN THỊ CÂU CHÚC
// ==================================================

function renderWish() {

    const wish =
        wishes[wishIndex];


    const date =
        document.getElementById("wishDate");

    const title =
        document.getElementById("wishTitle");

    const text =
        document.getElementById("wishText");

    const counter =
        document.getElementById("wishCounter");

    const dots =
        document.getElementById("wishDots");


    date.textContent =
        wish.date;


    title.textContent =
        wish.title;


    text.textContent =
        wish.text;


    counter.textContent =
        `Trang ${wishIndex + 1} / ${wishes.length}`;


    dots.innerHTML = "";


    wishes.forEach(
        (_, index) => {

            const dot =
                document.createElement("span");


            dot.className =
                "dot";


            if(index === wishIndex){

                dot.classList.add("active");

            }


            dot.addEventListener(
                "click",
                () => {

                    goWish(index);

                }
            );


            dots.appendChild(dot);

        }
    );

}



// ==================================================
// CHUYỂN CÂU CHÚC
// ==================================================

function changeWish(step) {

    wishIndex =
        (
            wishIndex +
            step +
            wishes.length
        )
        %
        wishes.length;


    renderWish();

}



// ==================================================
// ĐẾN CÂU CHÚC CỤ THỂ
// ==================================================

function goWish(index) {

    wishIndex =
        index;


    renderWish();

}



// ==================================================
// MÈO BÍ MẬT 🐱
// ==================================================

const secretCat =
    document.getElementById("secretCat");

const secretMessage =
    document.getElementById("secretMessage");


secretCat.addEventListener(
    "click",
    () => {

        secretMessage.classList.toggle("show");

    }
);



// ==================================================
// TIM BAY ❤️
// ==================================================

document.addEventListener(
    "click",
    function(event) {

        if(
            event.target.closest(
                "button"
            )
        ){

            return;

        }


        const heart =
            document.createElement("div");


        heart.className =
            "click-heart";


        const hearts = [
            "❤️",
            "💖",
            "💕",
            "💗"
        ];


        heart.textContent =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];


        heart.style.left =
            event.clientX + "px";


        heart.style.top =
            event.clientY + "px";


        document.body.appendChild(
            heart
        );


        setTimeout(
            () => {

                heart.remove();

            },
            1700
        );

    }
);



// ==================================================
// KHỞI ĐỘNG
// ==================================================

renderMemory();

renderWish();

openPage("homePage");
const musicList = [

    {
        name: "music1",
        src: "music/music1.mp3"
    },

    {
        name: "music2",
        src: "music/music2.mp3"
    },

];