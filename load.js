// 웹 페이지의 HTML 요소가 모두 로드된 후 스크립트를 실행합니다.
document.addEventListener("DOMContentLoaded", function() {

    // 현재 페이지 URL을 기반으로 메뉴에 'active' 클래스를 추가하는 함수
    const setActiveNav = () => {
        const currentPage = window.location.pathname.split('/').pop();

        // ========== START: "홈" 메뉴 활성화 로직 추가 ==========
        // 현재 페이지가 index.html이거나 비어있으면(루트 경로) '홈'을 활성화
        if (currentPage === 'index.html' || currentPage === '') {
            document.querySelector('#nav-home')?.classList.add('active');
            return; 
        }
        // ========== END: "홈" 메뉴 활성화 로직 추가 ==========
        
        // '유니크 소개' 페이지일 경우
        if (currentPage === 'about.html') {
            document.querySelector('#nav-about')?.classList.add('active');
            return;
        }

        // '서비스 안내' 관련 페이지 목록
        const servicePages = ['patent.html', 'trademark.html', 'design.html', 'startup.html', 'dispute-transfer.html'];
        if (servicePages.includes(currentPage)) {
            document.querySelector('#nav-service')?.classList.add('active');
            return;
        }

        // '칼럼/뉴스레터' 관련 페이지 목록
        const columnPages = ['column.html', 'newsletter.html'];
        if (columnPages.includes(currentPage)) {
            document.querySelector('#nav-column')?.classList.add('active');
            return;
        }
        
        // '소식/정보' 관련 페이지 목록
        const govPages = ['gov-support.html'];
        if (govPages.includes(currentPage)) {
            document.querySelector('#nav-gov')?.classList.add('active');
            return;
        }
    };
    
    // 모바일 메뉴를 생성하고 이벤트를 연결하는 함수
    const setupMobileMenu = () => {
        const mobileMenuButton = document.querySelector('.mobile-menu-button');
        if (mobileMenuButton) {
            mobileMenuButton.addEventListener('click', function() {
                const existingMenu = document.querySelector('.mobile-menu-container');
                if (existingMenu) {
                    existingMenu.remove();
                    return;
                }
                const mobileMenu = document.createElement('div');
                mobileMenu.className = 'mobile-menu-container fixed inset-0 bg-white z-50 p-6';
                mobileMenu.innerHTML = `
                    <div class="flex justify-between items-center mb-6">
                        <a href="index.html" class="font-bold text-2xl text-[#54B435]">유니크 특허사무소</a>
                        <button class="close-menu focus:outline-none">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                    <nav class="space-y-4">
                        <a href="index.html" class="block py-2 border-b">홈</a>
                        <a href="about.html" class="block py-2 border-b">유니크 소개</a>
                        <a href="patent.html" class="block py-2 border-b">서비스 안내</a>
                        <a href="column.html" class="block py-2 border-b">칼럼/뉴스레터</a>
                        <a href="gov-support.html" class="block py-2 border-b">소식/정보</a>
                        <a href="contact.html" class="block py-2">Contact Us</a>
                    </nav>
                `;
                document.body.appendChild(mobileMenu);
                mobileMenu.querySelector('.close-menu').addEventListener('click', function() {
                    mobileMenu.remove();
                });
            });
        }
    };

    // 1. 헤더 파일을 불러와서 삽입
    fetch('header.html')
        .then(response => response.ok ? response.text() : Promise.reject('Header not found'))
        .then(data => {
            document.getElementById('header-placeholder').innerHTML = data;
            setActiveNav();
            setupMobileMenu();
        })
        .catch(console.error);

    // 2. 푸터 파일을 불러와서 삽입
    fetch('footer.html')
        .then(response => response.ok ? response.text() : Promise.reject('Footer not found'))
        .then(data => {
            document.getElementById('footer-placeholder').innerHTML = data;
        })
        .catch(console.error);
});