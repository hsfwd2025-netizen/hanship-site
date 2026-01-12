// AOS
AOS.init({
    duration: 1000,
    once: true,
    easing: 'ease-out-cubic'
});

// Swiper (메인 페이지에만 있을 수 있으니 선택적으로 실행)
if (document.querySelector('.hero-swiper')) {
    const swiper = new Swiper('.hero-swiper', {
        loop: true,
        autoplay: { delay: 3500, disableOnInteraction: false },
        pagination: { el: '.swiper-pagination', clickable: true },
    });
}

document.addEventListener("DOMContentLoaded", () => {

    // NAV가 include 후 DOM에 삽입될 때까지 약간 대기
    setTimeout(() => {
        const path = window.location.pathname.split("/").pop();  // ex) services.html
        const isKo = window.location.pathname.startsWith("/ko/");

        // 한국어라면 경로 기준 파일명만 비교
        const currentPage = path === "" ? "index.html" : path;

        document.querySelectorAll("nav .nav-link").forEach(link => {
            const page = link.getAttribute("data-page");

            // /ko/ 페이지일 경우 비교 방식 보정
            if (isKo) {
                if (page === currentPage) link.classList.add("active");
            } else {
                if (page === currentPage) link.classList.add("active");
            }
        });

    }, 50);
});


// -------------------------------
// 언어 자동 설정
// -------------------------------
(function () {

    // langSelector 요소가 존재할 때만 실행
    const langSelect = document.getElementById("langSelector");
    if (!langSelect) return;   // 없으면 바로 종료 → 오류 방지

    const path = window.location.pathname;
    const file = path.split("/").pop();
    const isKorean = path.startsWith("/ko/");

    // html lang 자동 변경
    document.documentElement.lang = isKorean ? "ko" : "en";

    // 드롭다운 자동 선택
    langSelect.value = isKorean ? "ko" : "en";

})();


// -------------------------------
// 언어 변경 함수
// -------------------------------
function changeLang(lang) {
    const path = window.location.pathname;
    let file = path.split("/").pop();

    // 파일명이 없는 경우 → index.html 처리
    if (file === "" || file === "/") {
        file = "index.html";
    }

    if (lang === "en") {
        window.location.href = "/" + file;
        return;
    }

    if (lang === "ko") {
        window.location.href = "/ko/" + file;
        return;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const isKorean = window.location.pathname.startsWith("/ko/");
    const prefix = isKorean ? "/ko/" : "/";

    const nav = {
        home: prefix + "index.html",
        services: prefix + "services.html",
        contact: prefix + "contact.html"
    };

    if (document.getElementById("nav-home"))
        document.getElementById("nav-home").href = nav.home;
    if (document.getElementById("nav-services"))
        document.getElementById("nav-services").href = nav.services;
    if (document.getElementById("nav-contact"))
        document.getElementById("nav-contact").href = nav.contact;
});


// NAV 불러오기
fetch("/assets/components/nav.html")
    .then(res => res.text())
    .then(html => {
        document.getElementById("nav-placeholder").innerHTML = html;

        // NAV 로드 후 언어 스위치 적용
        if (typeof initLanguage === "function") {
            initLanguage();
        }

        // ★ NAV 로드 후 메뉴 텍스트 언어 변경
        const isKorean = window.location.pathname.startsWith("/ko/");

        if (isKorean) {
            // 메뉴 텍스트 한국어로 변경
            document.getElementById("nav-home").textContent = "홈";
            document.getElementById("nav-services").textContent = "서비스";
            document.getElementById("nav-contact").textContent = "문의";

            // 셀렉트 옵션 한국어로
            const langSelect = document.getElementById("langSelector");
            langSelect.innerHTML = `
                <option value="en">영어</option>
                <option value="ko" selected>한국어</option>
            `;

        } else {
            // 메뉴 텍스트 영어로 변경
            document.getElementById("nav-home").textContent = "Home";
            document.getElementById("nav-services").textContent = "Services";
            document.getElementById("nav-contact").textContent = "Contact";

            // 셀렉트 옵션 영어로
            const langSelect = document.getElementById("langSelector");
            langSelect.innerHTML = `
                <option value="en" selected>English</option>
                <option value="ko">Korean</option>
            `;
        }


        /* ★ NAV 로드 후 active 메뉴 적용 */
        const path = window.location.pathname.split("/").pop();  
        const isKo = window.location.pathname.startsWith("/ko/");
        const currentPage = path === "" ? "index.html" : path;

        document.querySelectorAll("nav .nav-link").forEach(link => {
            const page = link.getAttribute("data-page");

            if (page === currentPage) {
                link.classList.add("active");
            }
        });

    })
    .catch(err => console.error("NAV Load Error:", err));




// FOOTER 불러오기
fetch("/assets/components/footer.html")
    .then(res => res.text())
    .then(html => {
        document.getElementById("footer-placeholder").innerHTML = html;
    })
    .catch(err => console.error("Footer Load Error:", err));



/* -------------------------
   언어 자동 처리
-------------------------- */

(function () {
    const path = window.location.pathname;  // 예: /ko/services.html
    const file = path.split("/").pop();     // services.html
    const isKO = path.startsWith("/ko/");

    // html lang 설정
    document.documentElement.lang = isKO ? "ko" : "en";

    // 드롭다운 선택값 반영
    const langSelect = document.getElementById("langSelector");
    if (langSelect) {
        langSelect.value = isKO ? "ko" : "en";
    }
})();

// 언어 변경
function changeLang(lang) {
    const path = window.location.pathname;
    const file = path.split("/").pop();

    if (lang === "en") {
        window.location.href = "/" + file;          // /index.html
    }

    if (lang === "ko") {
        window.location.href = "/ko/" + file;       // /ko/index.html
    }
}


function initLanguage() {

    const path = window.location.pathname;
    let file = path.split("/").pop();
    if (file === "" || file === "/") file = "index.html";

    const isKorean = path.startsWith("/ko/");
    document.documentElement.lang = isKorean ? "ko" : "en";

    const langSelect = document.getElementById("langSelector");
    if (!langSelect) return;  // nav 로드 전 실행 방지

    // ★ 한국어 페이지면 자동으로 Korean 선택
    langSelect.value = isKorean ? "ko" : "en";

    // ★ 변경 이벤트
    langSelect.onchange = function () {
        if (this.value === "en") {
            window.location.href = "/" + file;
        }
        if (this.value === "ko") {
            window.location.href = "/ko/" + file;
        }
    };
}


document.addEventListener("DOMContentLoaded", function () {
    const floatingBtn = document.getElementById("floatingEmail");

    // 처음에 0.3초 뒤 텍스트 표시
    setTimeout(() => {
        floatingBtn.classList.add("show");
    }, 300);

    // 5초 뒤 텍스트 자동 숨김
    setTimeout(() => {
        floatingBtn.classList.add("hide-text");
    }, 4000);

    // 클릭 → 구글 폼 열기
    floatingBtn.addEventListener("click", () => {
        window.open("https://mail.google.com/mail/?view=cm&fs=1&to=admin@hsfwd.com", "_blank");
    });

    // PC: 마우스 올리면 다시 표시
    floatingBtn.addEventListener("mouseenter", () => {
        floatingBtn.classList.remove("hide-text");
        floatingBtn.classList.add("show");
    });

    floatingBtn.addEventListener("mouseleave", () => {
        floatingBtn.classList.add("hide-text");
    });

    // 🔥 모바일 터치 지원
    floatingBtn.addEventListener("touchstart", () => {
        floatingBtn.classList.remove("hide-text");
        floatingBtn.classList.add("show");
    });

    floatingBtn.addEventListener("touchend", () => {
        floatingBtn.classList.add("hide-text");
    });
});


window.addEventListener("scroll", function () {
    const navWrap = document.getElementById("nav-placeholder");

    if (window.scrollY > 100) {
        navWrap.classList.add("nav-fixed");
    } else {
        navWrap.classList.remove("nav-fixed");
    }
});