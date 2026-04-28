window.addEventListener("scroll", function () {
    const homeBtn = document.querySelector(".home-btn");

    if (window.scrollY > 100) { // 스크롤 100px 이상일 때
        homeBtn.style.display = "inline-block";
    } else {
        homeBtn.style.display = "none";
    }
});

$(".top-menu > li").mouseenter(function () {
    $(this).children("hr").css("transform", "scaleX(1)");
});

$(".top-menu > li").mouseleave(function () {
    $(this).children("hr").css("transform", "scaleX(0)");
});

function addToCart() {
    let countEl = document.querySelector(".count");
    let currentCount = parseInt(countEl.textContent, 10);
    countEl.textContent = currentCount + 1;
}

const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // 기본 제출 방지 (필요 시 제거 가능)
    const keyword = input.value.trim();
    if (keyword) {
        // 원하는 검색 로직
        // 예: 검색 페이지 이동
        window.location.href = "search.html?q=" + encodeURIComponent(keyword);

        // 또는 콘솔에 출력
        // console.log("검색어:", keyword);
    } else {
        alert("검색어를 입력하세요!");
    }
});

$(".cases").click(function() {
    $(".content").toggle();
    $(".slider").hide();
    $(".banner").hide();
});

$(".logo").click(function() {
    $(".slider").show();
    $(".banner").show();
    $(".content").hide();
})

const slides = document.querySelectorAll('.slide img');
let currentIndex = 0;

function showNextSlide() {
    slides[currentIndex].classList.remove('active'); // 현재 이미지 숨기기
    currentIndex = (currentIndex + 1) % slides.length; // 다음 이미지로 이동
    slides[currentIndex].classList.add('active'); // 다음 이미지 보이기
}

// 처음에 첫 번째 이미지 보이기
slides[currentIndex].classList.add('active');

// 3초마다 슬라이드 전환
setInterval(showNextSlide, 1000);


