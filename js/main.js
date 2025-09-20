const menuBtn = document.querySelector('.header__burger');
const menuClose = document.querySelector('.header__menu-close');
const menuList = document.querySelector('.header__menu');

menuBtn.addEventListener('click', () =>{
    menuList.classList.toggle('header__menu-open');
    menuBtn.classList.toggle('burger__z-index');
    menuBtn.classList.toggle('active');
});

menuClose.addEventListener('click', () =>{
    menuList.classList.remove('header__menu-open');
    menuBtn.classList.remove('burger__z-index');
    menuBtn.classList.remove('active');
});


