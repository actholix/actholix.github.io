/* =================================
   1. HTMLの要素を取得
================================= */

const menuToggle = document.getElementById("menuToggle");
const menuOverlay = document.getElementById("menuOverlay");

const menuLinks = document.querySelectorAll(".menu-link");


/* =================================
   2. メニューを開く
================================= */

function openMenu() {

    // メニュー画面を表示
    menuOverlay.classList.add("open");

    // ボタンを✕に変形
    menuToggle.classList.add("is-open");

    // 背景ページのスクロールを禁止
    document.body.style.overflow = "hidden";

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

    // スクロールを元に戻す
    document.body.style.overflow = "";

    // アクセシビリティ用の状態変更
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "メニューを開く");

}


/* =================================
   4. メニューボタンのクリック
================================= */

menuToggle.addEventListener("click", function() {

    const isOpen = menuOverlay.classList.contains("open");

    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }

});



/* =================================
   5. メニュー項目をクリックしたとき
================================= */

menuLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        // ここではメニューを閉じない
        // そのままページ遷移させる

    });

});