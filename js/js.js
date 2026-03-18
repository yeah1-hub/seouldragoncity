
const gnbItems = document.querySelectorAll('.gnb>ul>li');
const megaMenuBg = document.querySelector('.megaMenuBg');
const megaMenuInner = document.querySelector('.megaMenuInner');
const allDepth2 = document.querySelectorAll('.gnbDepth2');
const headerWrap = document.getElementById('headerWrap');

gnbItems.forEach((item) => {
    const depth2 = item.querySelector('.gnbDepth2');

    item.addEventListener('mouseenter', function () {
        // depth2가 없으면 메가메뉴 닫고 종료
        if (!depth2) {
            megaMenuBg.style.height = '0';
            allDepth2.forEach(d => d.classList.remove('active'));
            headerWrap.classList.remove('menuOpen');
            return;
        }

        // 헤더 배경 추가
        headerWrap.classList.add('menuOpen');

        // 메가메뉴 열기
        megaMenuBg.style.height = '280px';

        // 모든 서브메뉴 즉시 숨기기 (잔상 제거)
        allDepth2.forEach(d => {
            d.classList.remove('active');
            d.style.opacity = '0';
        });

        // 현재 메뉴 아이템의 left 위치 계산 (36px 더해줌)
        const itemLeft = this.offsetLeft + 36;

        // 서브메뉴를 megaMenuInner에 추가
        megaMenuInner.appendChild(depth2);
        depth2.style.left = itemLeft + 'px';

        // 약간의 지연 후 페이드인
        setTimeout(() => {
            depth2.style.opacity = '1';
            depth2.classList.add('active');
        }, 50);
    });
});

// gnb 영역 벗어나면 메가메뉴 닫기
const gnb = document.querySelector('.gnb');
gnb.addEventListener('mouseleave', function () {
    megaMenuBg.style.height = '0';
    allDepth2.forEach(d => d.classList.remove('active'));

    headerWrap.classList.remove('menuOpen');
});



const mobileMenu = document.getElementById('mobileMenu');


// 햄버거 버튼 동작
const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
});

mobileMenu.querySelectorAll('ul > li > a').forEach(link => {
    const depth2 = link.nextElementSibling;
    if (depth2) {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // 이미 열려있으면 그냥 닫기
            const isOpen = depth2.classList.contains('open');

            // 모든 2depth 닫기
            mobileMenu.querySelectorAll('.mobileDepth2').forEach(d => {
                d.classList.remove('open');
            });

            // 클릭한 게 닫혀있었으면 열게하기
            if (!isOpen) {
                depth2.classList.add('open');
            }
        });
    }
});


const mobileClose = document.getElementById('mobileClose');

mobileClose.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
});