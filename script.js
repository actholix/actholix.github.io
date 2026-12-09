/* =================================
   1. HTMLの要素を取得
================================= */

// メニューボタン
const menuToggle = document.getElementById("menuToggle");

// メニュー画面
const menuOverlay = document.getElementById("menuOverlay");

// 扉
const doorLink = document.getElementById("doorLink");

// メニュー内のリンク
const menuLinks = document.querySelectorAll(".menu-link");


/* =================================
   2. メニューを開く
================================= */

function openMenu() {

    // メニュー画面を表示
    menuOverlay.classList.add("open");

    // ボタンを✕に変形
    menuToggle.classList.add("is-open");

    // アクセシビリティ用の状態変更
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "メニューを閉じる");
}


/* =================================
   3. メニューを閉じる
================================= */

function closeMenu() {

    // メニュー画面を非表示
    menuOverlay.classList.remove("open");

    // ボタンを≡に戻す
    menuToggle.classList.remove("is-open");

    // アクセシビリティ用の状態変更
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "メニューを開く");
}


/* =================================
   4. メニューボタンのクリック
================================= */

menuToggle.addEventListener("click", function() {

    // 現在メニューが開いているか確認
    const isOpen = menuOverlay.classList.contains("open");

    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }

});


/* =================================
   5. 扉をクリックしたとき
================================= */

doorLink.addEventListener("click", function(event) {

    // リンク本来の移動動作を止める
    event.preventDefault();

    // メニューを開く
    openMenu();

});

/* =================================
   6. メニュー項目をクリックしたとき
================================= */

menuLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        // メニューを閉じるアニメーションを停止
        menuOverlay.style.transition = "none";

        // メニューを完全に表示した状態に固定
        menuOverlay.style.opacity = "1";
        menuOverlay.style.visibility = "visible";
        menuOverlay.style.pointerEvents = "auto";

        // ページ遷移
        window.location.href = link.href;

    });

});


/* =================================
   7. スマホ版：扉のスクロール演出
================================= */

const mobileQuery = window.matchMedia("(max-width: 600px)");

let doorObserver = null;

function setupMobileDoorEffect() {

    // 以前の監視を解除
    if (doorObserver) {
        doorObserver.disconnect();
        doorObserver = null;
    }

    // いったん通常画像に戻す
    doorLink.classList.remove("mobile-active");

    // PCでは通常のマウスホバーを使用
    if (!mobileQuery.matches) {
        return;
    }

    // 扉全体を監視対象にする
    const doorArea = document.querySelector(".home .image");

    if (!doorArea) return;

    doorObserver = new IntersectionObserver(function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                doorLink.classList.add("mobile-active");
            } else {
                doorLink.classList.remove("mobile-active");
            }

        });

    }, {
        root: null,
        rootMargin: "-35% 0px -35% 0px",
        threshold: 0
    });

    doorObserver.observe(doorArea);
}

// 初回設定
setupMobileDoorEffect();

// 画面幅が変わったときにも再設定
mobileQuery.addEventListener("change", setupMobileDoorEffect);