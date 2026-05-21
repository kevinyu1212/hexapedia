import { renderDashboard } from './components/dashboard.js';
import { renderArchive } from './components/archive.js';
import { renderResources } from './components/resources.js';

const viewport = document.getElementById('app-viewport');
const sidebar = document.getElementById('sidebarNode');
const openBtn = document.getElementById('menuOpenBtn');
const closeBtn = document.getElementById('menuCloseBtn');

// 모듈 라우팅 맵
const routes = {
    dashboard: renderDashboard,
    archive: renderArchive,
    resources: renderResources
};

function navigate(page) {
    if (routes[page]) {
        viewport.innerHTML = routes[page]();
        window.scrollTo(0, 0);
    } else {
        viewport.innerHTML = `
        <div style="padding:40px; text-align:center; color:#94a3b8;">
            <i class="fa-solid fa-screwdriver-wrench" style="font-size:40px; color:#f43f5e; margin-bottom:15px;"></i>
            <h2>[노드 확장 중] 해당 모듈 화면은 빌드 준비 중입니다.</h2>
        </div>`;
    }
    sidebar.classList.remove('active');
}

// 초기 로드
document.addEventListener('DOMContentLoaded', () => {
    navigate('dashboard');

    // 사이드바 개폐 이벤트
    if(openBtn) openBtn.addEventListener('click', () => sidebar.classList.add('active'));
    if(closeBtn) closeBtn.addEventListener('click', () => sidebar.classList.remove('active'));

    // 내비게이션 바인딩
    const navMapping = {
        'logoHome': 'dashboard', 'navDashboard': 'dashboard', 'footDashboard': 'dashboard',
        'navArchive': 'archive', 'footArchive': 'archive',
        'navResources': 'resources', 'footResources': 'resources'
    };

    Object.keys(navMapping).forEach(id => {
        const el = document.getElementById(id);
        if(el) el.addEventListener('click', () => navigate(navMapping[id]));
    });

    // 🔒 회원가입 중복확인 및 계정 인증 코어 엔진
    const authBtn = document.getElementById('authModalBtn');
    const overlay = document.getElementById('authOverlayNode');
    const authClose = document.getElementById('authCloseBtn');
    const toggleMode = document.getElementById('toggleAuthMode');
    
    const title = document.getElementById('authTitle');
    const sub = document.getElementById('authSub');
    const icon = document.getElementById('authIcon');
    const emailInput = document.getElementById('authEmail');
    const pwInput = document.getElementById('authPw');
    const duplicateBtn = document.getElementById('checkDuplicateBtn');
    const submitBtn = document.getElementById('primaryAuthSubmit');
    const nickDisplay = document.getElementById('sidebarUserNick');

    let isSignUpMode = false;
    let isDuplicateChecked = false;
    const existingUsers = ["admin@hexatopia.com", "nature@naturing.org", "test@test.com"];

    if (authBtn && overlay) {
        authBtn.addEventListener('click', () => {
            overlay.style.display = 'flex';
            resetForm();
        });
        
        if(authClose) authClose.addEventListener('click', () => { overlay.style.display = 'none'; });
        overlay.addEventListener('click', (e) => { if(e.target === overlay) overlay.style.display = 'none'; });
    }

    function resetForm() {
        emailInput.value = "";
        pwInput.value = "";
        isDuplicateChecked = false;
        emailInput.disabled = false;
        if(isSignUpMode) {
            submitBtn.style.background = "#475569";
        }
    }

    if(toggleMode) {
        toggleMode.addEventListener('click', (e) => {
            e.preventDefault();
            isSignUpMode = !isSignUpMode;
            resetForm();

            if (isSignUpMode) {
                icon.style.color = "#38bdf8";
                title.innerText = "연구원 관제 프로필 개설";
                sub.innerText = "새로운 생태계 데이터 노드를 생성합니다";
                duplicateBtn.style.display = "block";
                submitBtn.innerText = "가입 승인 및 계정 생성";
                submitBtn.style.background = "#475569";
                toggleMode.innerText = "이미 계정이 있습니까? 로그인하기";
            } else {
                icon.style.color = "#10b981";
                title.innerText = "연구원 로그포트";
                sub.innerText = "시민과학 커널 및 사육 세션 동기화";
                duplicateBtn.style.display = "none";
                submitBtn.innerText = "로그인";
                submitBtn.style.background = "#10b981";
                toggleMode.innerText = "새로운 개체 관제 계정 생성 (회원가입)";
            }
        });
    }

    if(duplicateBtn) {
        duplicateBtn.addEventListener('click', () => {
            const email = emailInput.value.trim();
            if (!email || !email.includes('@')) {
                alert('올바른 이메일 형식을 입력한 후 중복을 확인하세요.');
                return;
            }

            if (existingUsers.includes(email)) {
                alert('❌ [사용 불가] 이미 등록된 연구원 계정입니다. 다른 이메일을 사용하세요.');
                isDuplicateChecked = false;
                submitBtn.style.background = "#475569";
            } else {
                alert('✅ [사용 가능] 즉시 사용 가능한 청정 노드 계정입니다.');
                isDuplicateChecked = true;
                emailInput.disabled = true;
                submitBtn.style.background = "#38bdf8";
            }
        });
    }

    if(submitBtn) {
        submitBtn.addEventListener('click', () => {
            const email = emailInput.value.trim();
            const pw = pwInput.value.trim();

            if (!email || !pw) {
                alert('이메일과 비밀번호 자격 증명을 모두 채워주세요.');
                return;
            }

            if (isSignUpMode) {
                if (!isDuplicateChecked) {
                    alert('가입을 진행하기 전에 반드시 [중복 확인]을 완료해야 합니다.');
                    return;
                }
                alert('🎉 [회원가입 성공] 신규 생태 관제 계정이 활성화되었습니다!');
            } else {
                alert('🔑 [로그인 성공] 서버 커널 동기화에 성공했습니다.');
            }

            const userNick = email.split('@')[0];
            if(nickDisplay) nickDisplay.innerText = `🔬 ${userNick} 연구원`;
            authBtn.innerHTML = `<i class="fa-solid fa-user-check" style="color:#10b981;"></i> ${userNick}`;
            authBtn.style.borderColor = "#10b981";
            authBtn.style.color = "#ffffff";
            
            overlay.style.display = 'none';
        });
    }
});