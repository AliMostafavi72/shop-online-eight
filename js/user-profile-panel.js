;(function($) {



    'use strict';

    var isMobile = {
        Android: function() {
            return navigator.userAgent.match(/Android/i);
        },
        BlackBerry: function() {
            return navigator.userAgent.match(/BlackBerry/i);
        },
        iOS: function() {
            return navigator.userAgent.match(/iPhone|iPad|iPod/i);
        },
        Opera: function() {
            return navigator.userAgent.match(/Opera Mini/i);
        },
        Windows: function() {
            return navigator.userAgent.match(/IEMobile/i);
        },
        any: function() {
            return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
        }
    }; // is Mobile

    var responsiveMenu = function() {
        var menuType = 'desktop';

        $(window).on('resize', function() {
            var currMenuType = 'desktop';

            if (matchMedia('only screen and (max-width: 1200px)').matches) {
                currMenuType = 'mobile';
                console.log("done")
            }

            if (currMenuType !== menuType) {
                menuType = currMenuType;

                if (currMenuType === 'mobile') {
                    var $mobileMenu = $('#mainnav').attr('id', 'mainnav-mobi').hide();
                    var hasChildMenu = $('#mainnav-mobi').find('li:has(ul)');
                    var hasChildMenuMega = $('#mainnav-mobi').find('li:has(div.submenu)');

                    $('#header').after($mobileMenu);
                    hasChildMenu.children('ul').hide();
                    hasChildMenu.children('a').after('<span class="btn-submenu"></span>');
                    hasChildMenuMega.children('div.submenu').hide();
                    $('ul.submenu-child').hide();
                    hasChildMenuMega.find('h3').append('<span class="btn-submenu-child"></span>');
                    $('.btn-menu').removeClass('active');

                } else {
                    var $desktopMenu = $('#mainnav-mobi').attr('id', 'mainnav').removeAttr('style');
                    $desktopMenu.find('.submenu').removeAttr('style');
                    $('#header').find('.nav-wrap').append($desktopMenu);
                    $('.btn-submenu').remove();
                    $('ul.submenu-child').show();
                    $('h3').children('span').removeClass('btn-submenu-child');
                }
            }
        });


        $(document).ready(function (){
            var currMenuType = 'desktop';

            if (matchMedia('only screen and (max-width: 1200px)').matches) {
                currMenuType = 'mobile';
                console.log("done")
            }

            if (currMenuType !== menuType) {
                menuType = currMenuType;

                if (currMenuType === 'mobile') {
                    var $mobileMenu = $('#mainnav').attr('id', 'mainnav-mobi').hide();
                    var hasChildMenu = $('#mainnav-mobi').find('li:has(ul)');
                    var hasChildMenuMega = $('#mainnav-mobi').find('li:has(div.submenu)');

                    $('#header').after($mobileMenu);
                    hasChildMenu.children('ul').hide();
                    hasChildMenu.children('a').after('<span class="btn-submenu"></span>');
                    hasChildMenuMega.children('div.submenu').hide();
                    $('ul.submenu-child').hide();
                    hasChildMenuMega.find('h3').append('<span class="btn-submenu-child"></span>');
                    $('.btn-menu').removeClass('active');

                } else {
                    var $desktopMenu = $('#mainnav-mobi').attr('id', 'mainnav').removeAttr('style');
                    $desktopMenu.find('.submenu').removeAttr('style');
                    $('#header').find('.nav-wrap').append($desktopMenu);
                    $('.btn-submenu').remove();
                    $('ul.submenu-child').show();
                    $('h3').children('span').removeClass('btn-submenu-child');
                }
            }
        });
        $('.btn-menu').on('click', function() {
            $('#mainnav-mobi').slideToggle(300);
            $(this).toggleClass('active');
            return false;
        });

        $(document).on('click', '#mainnav-mobi li.has-mega-menu .row .btn-submenu-child', function(e) {
            $(this).toggleClass('active').parent('h3.cat-title').next('.submenu-child').slideToggle(400);
            e.stopImmediatePropagation();
            return false;
        });

        $(document).on('click', '#mainnav-mobi li .btn-submenu', function(e) {
            $(this).toggleClass('active').next('.submenu').slideToggle(400);
            e.stopImmediatePropagation();
            return false;
        });

    }; // Responsive Menu

    var responsiveMenuMega_S2 = function() {
        var menuType = 'desktop';

        $(window).on('resize', function() {
            var currMenuType = 'desktop';

            if (matchMedia('only screen and (max-width: 1200px)').matches) {
                currMenuType = 'mobile';
            }

            if (currMenuType !== menuType) {
                menuType = currMenuType;

                if ($('body').hasClass('grid')) {
                    if (currMenuType === 'mobile') {
                        var $mobileMenuMegaV2 = $('#mega-menu').attr('id', 'mega-mobile').hide();
                        var ChildMenuMegaV2 = $('.header-bottom').find('.grid-right');
                        var ChildDropmenuV2 = $('.drop-menu').children('.one-third');

                        $('.btn-mega').hide();
                        $('#header').after($mobileMenuMegaV2);
                        ChildMenuMegaV2.append('<div class="btn-menu-mega"><span></span></div>');

                        $('.drop-menu').hide();
                        $mobileMenuMegaV2.find('.dropdown').append('<span class="btn-dropdown"></span>');

                        ChildDropmenuV2.children('ul').hide();
                        $('.drop-menu').find('.cat-title').append('<span class="btn-dropdown-child"></span>');

                    } else {
                        var $desktopMenuMegaV2 = $('#mega-mobile').attr('id', 'mega-menu').removeAttr('style');

                        $desktopMenuMegaV2.find('.drop-menu').removeAttr('style');
                        $('.header-bottom.style1').find('.grid-left').append($desktopMenuMegaV2);
                    }
                }
            }
        });
        $(document).ready(function (){
            var currMenuType = 'desktop';

            if (matchMedia('only screen and (max-width: 1200px)').matches) {
                currMenuType = 'mobile';
            }

            if (currMenuType !== menuType) {
                menuType = currMenuType;

                if ($('body').hasClass('grid')) {
                    if (currMenuType === 'mobile') {
                        var $mobileMenuMegaV2 = $('#mega-menu').attr('id', 'mega-mobile').hide();
                        var ChildMenuMegaV2 = $('.header-bottom').find('.grid-right');
                        var ChildDropmenuV2 = $('.drop-menu').children('.one-third');

                        $('.btn-mega').hide();
                        $('#header').after($mobileMenuMegaV2);
                        ChildMenuMegaV2.append('<div class="btn-menu-mega"><span></span></div>');

                        $('.drop-menu').hide();
                        $mobileMenuMegaV2.find('.dropdown').append('<span class="btn-dropdown"></span>');

                        ChildDropmenuV2.children('ul').hide();
                        $('.drop-menu').find('.cat-title').append('<span class="btn-dropdown-child"></span>');

                    } else {
                        var $desktopMenuMegaV2 = $('#mega-mobile').attr('id', 'mega-menu').removeAttr('style');

                        $desktopMenuMegaV2.find('.drop-menu').removeAttr('style');
                        $('.header-bottom.style1').find('.grid-left').append($desktopMenuMegaV2);
                    }
                }
            }
        });


        $(document).on('click', '#mega-mobile ul.menu li a .btn-dropdown', function(e) {
            $(this).toggleClass('active').closest('li').children('.drop-menu').slideToggle(400);
            e.stopImmediatePropagation();
            return false;
        });

        $(document).on('click', '#mega-mobile .btn-dropdown-child', function(e) {
            $(this).toggleClass('active').closest('.one-third').children('ul').slideToggle(400);
            e.stopImmediatePropagation();
            return false;
        });

    }; // Responsive Menu Mega S2

    var responsiveMenuMega = function() {
        var menuType = 'desktop';

        $(window).on('resize', function() {
            var currMenuType = 'desktop';

            if (matchMedia('only screen and (max-width: 1200px)').matches) {
                currMenuType = 'mobile';
            }

            if (currMenuType !== menuType) {
                menuType = currMenuType;

                if (currMenuType === 'mobile') {
                    var $mobileMenuMega = $('#mega-menu').attr('id', 'mega-mobile').hide();
                    var ChildMenuMega = $('.header-bottom').find('.col-2');
                    var ChildDropmenu = $('.drop-menu').children('.one-third');

                    $('.btn-mega').hide();
                    $('#header').after($mobileMenuMega);
                    ChildMenuMega.append('<div class="btn-menu-mega"><span></span></div>');

                    $('.drop-menu').hide();
                    $mobileMenuMega.find('.dropdown').append('<span class="btn-dropdown"></span>');

                    ChildDropmenu.children('ul').hide();
                    $('.drop-menu').find('.cat-title').append('<span class="btn-dropdown-child"></span>');

                } else {
                    var $desktopMenuMega = $('#mega-mobile').attr('id', 'mega-menu').removeAttr('style');

                    $('.btn-mega').show();
                    $desktopMenuMega.find('.drop-menu').removeAttr('style');
                    $('.header-bottom').find('.col-2').append($desktopMenuMega);
                    $('.btn-menu-mega').remove();
                    $('.btn-dropdown-child').remove();
                    $('.drop-menu').children('.one-third').children('ul').show();
                }
            }
        });
        $(document).ready(function (){

            var currMenuType = 'desktop';

            if (matchMedia('only screen and (max-width: 1200px)').matches) {
                currMenuType = 'mobile';
            }

            if (currMenuType !== menuType) {
                menuType = currMenuType;

                if (currMenuType === 'mobile') {
                    var $mobileMenuMega = $('#mega-menu').attr('id', 'mega-mobile').hide();
                    var ChildMenuMega = $('.header-bottom').find('.col-2');
                    var ChildDropmenu = $('.drop-menu').children('.one-third');

                    $('.btn-mega').hide();
                    $('#header').after($mobileMenuMega);
                    ChildMenuMega.append('<div class="btn-menu-mega"><span></span></div>');

                    $('.drop-menu').hide();
                    $mobileMenuMega.find('.dropdown').append('<span class="btn-dropdown"></span>');

                    ChildDropmenu.children('ul').hide();
                    $('.drop-menu').find('.cat-title').append('<span class="btn-dropdown-child"></span>');

                } else {
                    var $desktopMenuMega = $('#mega-mobile').attr('id', 'mega-menu').removeAttr('style');

                    $('.btn-mega').show();
                    $desktopMenuMega.find('.drop-menu').removeAttr('style');
                    $('.header-bottom').find('.col-2').append($desktopMenuMega);
                    $('.btn-menu-mega').remove();
                    $('.btn-dropdown-child').remove();
                    $('.drop-menu').children('.one-third').children('ul').show();
                }
            }

        });
        $(document).on('click', '.btn-menu-mega', function() {
            $('#mega-mobile').slideToggle(300);
            $(this).toggleClass('active');
            return false;
        });

        $(document).on('click', '#mega-mobile ul.menu li a .btn-dropdown', function(e) {
            $(this).toggleClass('active').closest('li').children('.drop-menu').slideToggle(400);
            e.stopImmediatePropagation();
            return false;
        });

        $(document).on('click', '#mega-mobile .btn-dropdown-child', function(e) {
            $(this).toggleClass('active').closest('.one-third').children('ul').slideToggle(400);
            e.stopImmediatePropagation();
            return false;
        });

    }; // Responsive Menu Mega

    var searchButton = function() {
        var showsearch = $('.show-search button');
        showsearch.on('click',function() {
            $('.show-search').parent('div').children('.top-search.style1').toggleClass('active');
            showsearch.toggleClass('active');
        });
    }; // Show Search

    // Dom Ready

    $(function() {
        responsiveMenu();
        responsiveMenuMega_S2();
        responsiveMenuMega();
        searchButton();
    });

})(jQuery);

$(document).ready(function(){
    $('#cities-map svg g path').hover(function() {
        var className = $(this).attr('class');// tabriz
        var parrentClassName = $(this).parent('g').attr('class');// province
        var itemName = $('#cities-map .list .' + parrentClassName + ' .' + className + ' a').html();// تبریز
        //console.log(itemName);
        if (itemName) {
            $('#cities-map .list .' + parrentClassName + ' .' + className + ' a').addClass('hover');// رنگ تگ a عوض میشه
        }
    }, function() {
        $('#cities-map .list a').removeClass('hover');
    });

    $('#cities-map .list ul li ul li a').hover(function() {
        var className = $(this).parent('li').attr('class');// tabriz
        var parrentClassName = $(this).parent('li').parent('ul').parent('li').attr('class');// province
        var object = '#cities-map svg g.' + parrentClassName + ' path.' + className;// <path class="tabriz">
        var currentClass = $(object).attr('class');// class="tabriz"
        $(object).attr('class', currentClass + ' hover');// class="tabriz hover"
    }, function() {
        var className = $(this).parent('li').attr('class');// tabriz

        var parrentClassName = $(this).parent('li').parent('ul').parent('li').attr('class');
        var object = '#cities-map svg g.' + parrentClassName + ' path.' + className;
        var currentClass = $(object).attr('class');
        $(object).attr('class', currentClass.replace(' hover', ''));
    });

    $("#cities-map .list ul li ul li a").click(function(e) {
        e.preventDefault();
        var city = $(this).text();// تبریز
        console.log(city);
        var cityEnglish = $(this).parent().attr("class");// tabriz
        $("#cities-map .list ul li ul li a").removeClass("active");// هر چی کلاس اکتیو هستش حذف میشه
        $("#cities-map path").removeClass("active");// هر چی کلاس اکتیو هستش حذف میشه
        $(this).addClass("active");// به اون موردی که کلیک شده کلاس اکتیو اضافه میشه
        $("#cities-map path[class='" + cityEnglish + "']").addClass("active");// به تگ پث هم کلاس اکتیو اضافه میشه
        $("#cities-map path[class='" + cityEnglish + " hover']").addClass("active");
        $("#btn-cities span").text(city);// به تگ اسپن محتوای متنی که کلیک شده اضافه میشه
        $('.modal.in').modal('hide');
    });

    $("#cities-map svg g path").click(function() {
        var className = $(this).attr("class");
        $("#cities-map a[href='#" + className + "']").trigger("click");
    });
});




let previousScrollPosition = window.scrollY;


const isElementVisible = (el) => {

    if (!el) return false;

    return window.getComputedStyle(el).display !== 'none';
};

window.addEventListener('scroll', function() {
    const currentScrollPosition = window.scrollY;


    const headerBottom = document.querySelector(".header-bottom");
    const megaMobile = document.getElementById('mega-mobile');
    const mainnavMobi = document.getElementById('mainnav-mobi');


    const headerHeight = headerBottom ? headerBottom.offsetHeight : 36;



    if (currentScrollPosition > 118) {


        if (headerBottom) {
            headerBottom.style.position = 'fixed';
            headerBottom.style.top = '0';
            headerBottom.style.right = '0';
            headerBottom.style.width = '100%';

        }


        if (megaMobile) {
            megaMobile.style.position = 'fixed';
            megaMobile.style.top = headerHeight + 'px';
            megaMobile.style.right = '0';

        }
        if (mainnavMobi) {
            mainnavMobi.style.position = 'fixed';
            mainnavMobi.style.top = headerHeight + 'px';
            mainnavMobi.style.right = '0';

        }



    }

    else if (currentScrollPosition <= 118 && currentScrollPosition < previousScrollPosition) {


        if (headerBottom && headerBottom.style.position === 'fixed') {
            headerBottom.style.position = 'relative';
            headerBottom.style.top = '';
            headerBottom.style.right = '';
            headerBottom.style.width = '';

        }


        if (megaMobile && megaMobile.style.position === 'fixed') {
            megaMobile.style.position = 'absolute';
            megaMobile.style.top = 'inherit';
            megaMobile.style.right = '';
            megaMobile.style.left = '0';

        }


        if (mainnavMobi && mainnavMobi.style.position === 'fixed') {
            mainnavMobi.style.position = 'absolute';
            mainnavMobi.style.top = 'inherit';
            mainnavMobi.style.right = '';
            mainnavMobi.style.left = '0';

        }
    }


    previousScrollPosition = currentScrollPosition;
});




allPrice=document.querySelectorAll(".price")
allPrice.forEach(function (price){
    if(price.innerText!=" "){
        price.textContent+=" تومان"
    }
});



function footerToggle(footerBtn) {
    $(footerBtn).toggleClass("btnActive");
    $(footerBtn).next().toggleClass("active");
}

let menuToggle = document.querySelector('.menuToggle');
menuToggle.onclick = function () {
    menuToggle.classList.toggle('open');
}




function increaseCount(a, b) {
    var input = b.nextElementSibling;
    var value = parseInt(input.value, 10);
    value = isNaN(value) ? 0 : value;
    value++;
    input.value = value;
}

function decreaseCount(a, b) {
    var input = b.previousElementSibling;
    var value = parseInt(input.value, 10);
    if (value > 1) {
        value = isNaN(value) ? 0 : value;
        value--;
        input.value = value;
    }
}

/*-------------user-profile---------*/




function showAddAddressModal() {
    const modal = document.getElementById('addAddressModal');
    modal.style.display = 'block';
    isFormVisible = true;
}

function closeAddAddressModal() {
    const modal = document.getElementById('addAddressModal');
    modal.style.display = 'none';
    isFormVisible = false;
}

function showProfileActivities() {
    hideAllSections();
    document.getElementById('profileActivities').style.display = 'block';
    setActiveLink(0);
}

function showProfileDetails() {
    hideAllSections();
    document.getElementById('profileDetails').style.display = 'block';
    setActiveLink(1);
}

function showOrderDetails() {
    hideAllSections();
    document.getElementById('orderDetails').style.display = 'block';
    setActiveLink(2);
}
function showTrackOrders() {
    hideAllSections();
    document.getElementById('track-orders').style.display = 'block';
    setActiveLink(3);
}
function showMyFavorite(){
    hideAllSections();
    document.getElementById('myFavorite').style.display = 'block';
    setActiveLink(4);
}

function showAddressBook() {
    hideAllSections();
    document.getElementById('addressBook').style.display = 'block';
    setActiveLink(5);
}
function showComments() {
    hideAllSections();
    document.getElementById('myComments').style.display = 'block';
    setActiveLink(6);
}
function showMessage() {
    hideAllSections();
    document.getElementById('myMessage').style.display = 'block';
    setActiveLink(7);
}


function hideAllSections() {
    document.getElementById('profileActivities').style.display = 'none';
    document.getElementById('orderDetails').style.display = 'none';
    document.getElementById('profileDetails').style.display = 'none';
    document.getElementById('addressBook').style.display = 'none';
    document.getElementById('myFavorite').style.display = 'none';
    document.getElementById('track-orders').style.display = 'none';
    document.getElementById('myComments').style.display = 'none';
    document.getElementById('myMessage').style.display = 'none';
}


function setActiveLink(index) {
    document.querySelector('.list-group-item.active').classList.remove('active');
    document.querySelectorAll('.list-group-item')[index].classList.add('active');
}

showProfileActivities();





function changeClass(clickedButton) {
    // همه دکمه‌ها رو پیدا کرده و کلاس‌ها رو به حالت اولیه برمی‌گرداند
    const buttons = document.querySelectorAll('.filter-message .btn');
    buttons.forEach(button => {
        button.classList.remove('btn-primary');
        button.classList.add('btn-light');
    });

    // به دکمه کلیک‌ شده کلاس btn-primary رو اضافه می‌کنیم
    clickedButton.classList.remove('btn-light');
    clickedButton.classList.add('btn-primary');
}



function getTrackingCode(button) {
    // گرفتن مقدار data-toggle از دکمه که کلیک شده است
    const trackingCode = button.getAttribute('data-toggle');

    // پیدا کردن فرم مربوطه به دکمه کلیک شده
    const trackingForm = button.closest('.tracking-code').nextElementSibling;
    const inputField = trackingForm.querySelector('.code-text');

    // قرار دادن مقدار کد رهگیری در فیلد ورودی مربوطه
    inputField.value = trackingCode;
}



document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.section');
    const contents = document.querySelectorAll('.content');

    sections.forEach(section => {
        section.addEventListener('click', () => {
            // مخفی کردن همه محتواها
            contents.forEach(content => {
                content.classList.add('hidden');
            });

            // غیر فعال کردن همه بخش‌ها
            sections.forEach(s => {
                s.classList.remove('active');
            });

            // نمایش محتوای مربوط به بخش کلیک شده
            const selectedSection = section.getAttribute('data-section');
            const activeContent = document.getElementById(selectedSection);
            activeContent.classList.remove('hidden');

            // فعال کردن بخش کلیک شده
            section.classList.add('active');
        });
    });
});



$(document).ready(function () {
    $(".sending-info").each(function (index, item) {
        $(item).click(function () {
            const see_info = $(item).parent().parent().next();
            see_info.slideToggle()
        });
    });
});


const repetitive_shopping = new Swiper('.swiper.repetitive-shopping', {
    // Optional parameters
    direction: 'horizontal',
    slidesPerView:3,
    spaceBetween: 15,

    // If we need pagination


    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints: {
        // when window width is >= 320px
        320: {
            slidesPerView: 1,
            spaceBetween: 10,
        },
        640: {
            slidesPerView: 2,
            spaceBetween: 10,
        },
        // when window width is >= 480px

        // when window width is >= 640px
        1100: {
            slidesPerView: 2,
            spaceBetween: 15,
        },
        1300: {
            slidesPerView: 3,
            spaceBetween: 15,
        },
        1600: {
            slidesPerView: 4,
            spaceBetween: 15,
        },
    }

});

function toPersianNumber(num) {
    const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return num.toString().replace(/\d/g, (d) => persianDigits[d]);
}

function convertAllNumbersToPersian() {
    // جستجو در تمامی عناصر صفحه
    const elements = document.body.getElementsByTagName('*');

    for (let i = 0; i < elements.length; i++) {
        const element = elements[i];
        // بررسی اینکه آیا عنصر متنی است
        if (element.childNodes.length > 0) {
            for (let j = 0; j < element.childNodes.length; j++) {
                const node = element.childNodes[j];
                // اگر نود متنی باشد
                if (node.nodeType === Node.TEXT_NODE) {
                    const text = node.nodeValue.trim();
                    // استفاده از regex برای پیدا کردن اعداد
                    if (/\d/.test(text)) {
                        const convertedText = toPersianNumber(text);
                        node.nodeValue = convertedText; // تغییر متن به شماره فارس
                    }
                }
            }
        }
    }
}

// فراخوانی تابع پس از بارگذاری صفحه
window.onload = convertAllNumbersToPersian;

let delete_icon = document.querySelectorAll(".delete");
let empty_cart_box_canvas = document.querySelector(".empty-cart-box-canvas");
let prd_box_list = document.querySelectorAll(".prd-box"); // لیست حال حاضر
let sum_canvas=document.querySelector(".sum-canvas")
let btn_cart=document.querySelector(".btn-cart a");
delete_icon.forEach(function (icon) {
    icon.addEventListener("click", function () {

        icon.closest(".prd-box").remove();


        prd_box_list = document.querySelectorAll(".prd-box"); // لیست جدید
        console.log(prd_box_list.length);

        if (prd_box_list.length === 0) {
            console.log(empty_cart_box_canvas.parentElement);
            empty_cart_box_canvas.parentElement.classList.remove("d-none");
            sum_canvas.classList.add("d-none")
            btn_cart.textContent="بروزرسانی سبد خرید"

        }
    });
});


const deleteFavIcon = document.querySelectorAll(".favorite-box .delete");
let favBoxList = document.querySelectorAll(".favorite-box");
const emptyFavBox = document.querySelector(".empty-favorite-box");
const mobileCheckout = document.querySelector(".mobile-checkout");

deleteFavIcon.forEach(function (icon) {
    icon.addEventListener("click", function () {

        const item = icon.closest(".favorite-box");
        if (item) {
            item.remove();
        }


        favBoxList = document.querySelectorAll(".favorite-box");
        console.log("تعداد آیتم‌های Favorites:", favBoxList.length);


        if (favBoxList.length === 0) {
            if (emptyFavBox) {
                emptyFavBox.parentElement.classList.remove("d-none");
            }
        }
    });
});
