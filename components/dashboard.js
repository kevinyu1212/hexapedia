export function renderDashboard() {
    return `
    <div class="naturing-hero" style="background: linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.95)), url('https://images.unsplash.com/photo-1576085898323-218337e3343c?w=1200') center/cover; padding: 60px 40px; border-radius: 20px; text-align: center; border: 1px solid #1e293b; margin-bottom: 35px;">
        <span style="background: #10b981; color: #ffffff; padding: 5px 12px; border-radius: 30px; font-size: 11px; font-weight: 700; letter-spacing: 0.05em;">HEXATOPIA CITIZEN SCIENCE</span>
        <h1 style="font-size: 34px; color: #ffffff; font-weight: 800; margin: 15px 0 10px; line-height: 1.3;">발밑의 자연을 <span style="color:#10b981;">기록</span>하고,<br>나만의 생태를 <span style="color:#f43f5e;">디자인</span>하다</h1>
        <p style="color: #94a3b8; font-size: 14px; max-width: 600px; margin: 0 auto 25px; line-height: 1.6;">헥사토피아는 필드에서의 가치 있는 발견 기록과, 실내에서의 정밀한 사육·표본 아카이빙을 모두 지원하는 절지동물 통합 관제 플랫폼입니다.</p>
    </div>

    <div class="core-sections-split" style="display: grid; grid-template-columns: 1fr 1fr; gap: 25px; margin-bottom: 40px;">
        
        <div style="background: #0f172a; border: 1px solid #14532d; padding: 30px; border-radius: 16px; box-shadow: 0 4px 20px rgba(16, 185, 129, 0.05); display: flex; flex-direction: column; justify-content: space-between;">
            <div>
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
                    <div style="background: rgba(16, 185, 129, 0.1); width: 40px; height: 40px; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #10b981; font-size: 18px;"><i class="fa-solid fa-compass"></i></div>
                    <h2 style="color: #ffffff; font-size: 20px; font-weight: 800;">관찰 및 기록 <span style="color: #10b981; font-size: 13px; font-weight: 500;">(Field Side)</span></h2>
                </div>
                <p style="color: #94a3b8; font-size: 13px; line-height: 1.6; margin-bottom: 20px;">야외에서 마주친 절지동물을 촬영하고 위치 정보와 함께 지도에 바인딩하세요. 누적된 데이터는 한반도 무척추동물 격리 연구의 소중한 지표가 됩니다.</p>
            </div>
            
            <div style="background: #070d19; padding: 15px; border-radius: 10px; border: 1px solid #1e293b; font-size: 13px; color: #cbd5e1; display: flex; justify-content: space-between; align-items: center;">
                <span>활동 중인 시민 연구원 수</span>
                <span style="color: #10b981; font-weight: bold; font-size: 16px;">3,410 명</span>
            </div>
        </div>

        <div style="background: #0f172a; border: 1px solid #881337; padding: 30px; border-radius: 16px; box-shadow: 0 4px 20px rgba(244, 63, 94, 0.05);">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
                <div style="background: rgba(244, 63, 94, 0.1); width: 40px; height: 40px; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #f43f5e; font-size: 18px;"><i class="fa-solid fa-flask"></i></div>
                <h2 style="color: #ffffff; font-size: 20px; font-weight: 800;">채집 · 사육 · 표본 <span style="color: #f43f5e; font-size: 13px; font-weight: 500;">(Lab Side)</span></h2>
            </div>
            <p style="color: #94a3b8; font-size: 13px; line-height: 1.6; margin-bottom: 18px;">실내 개체의 피딩 주기, 탈피 상태를 관리하고 마니아 커뮤니티와 전문 노하우 가이드를 탐색하세요.</p>
            
            <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px;">
                <div style="background: #111c3a; padding: 12px 15px; border-radius: 8px; border: 1px solid #1e293b; display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 13px; color: #ffffff; font-weight: 600;"><i class="fa-solid fa-people-roof" style="color:#f43f5e; margin-right: 6px;"></i> 사육 · 표본 커뮤니티</span>
                    <span style="font-size: 11px; background: rgba(244, 63, 94, 0.15); color: #f43f5e; padding: 2px 6px; border-radius: 4px; font-weight: bold;">활성화 중</span>
                </div>
                <div style="background: #111c3a; padding: 12px 15px; border-radius: 8px; border: 1px solid #1e293b; display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 13px; color: #ffffff; font-weight: 600;"><i class="fa-solid fa-book-open-reader" style="color:#f43f5e; margin-right: 6px;"></i> 전문 사육정보 라이브러리</span>
                    <span style="font-size: 11px; background: #1e293b; color: #94a3b8; padding: 2px 6px; border-radius: 4px;">도서관 확장</span>
                </div>
            </div>

            <div style="background: #070d19; padding: 15px; border-radius: 10px; border: 1px solid #1e293b; font-size: 13px; color: #cbd5e1; display: flex; justify-content: space-between; align-items: center;">
                <span>현재 등록된 디지털 표본 건수</span>
                <span style="color: #f43f5e; font-weight: bold; font-size: 16px;">12,482 점</span>
            </div>
        </div>

    </div>
    `;
}