export function renderBreedingInfo() {
    return `
    <div class="breeding-info-wrapper" style="display: flex; flex-direction: column; gap: 30px;">
        <div class="page-header" style="background: linear-gradient(135deg, #1c1917 0%, #0f172a 100%); padding: 40px; border-radius: 16px; border: 1px solid #44403c;">
            <h1 style="font-size: 26px; color: #ffffff; margin-bottom: 8px;"><i class="fa-solid fa-book-open" style="color: #f43f5e;"></i> 절지동물 사육 정보 가이드</h1>
            <p style="color: #94a3b8; font-size: 14px;">학술적 근거와 베테랑 브리더들의 데이터를 종합한 종별 표준 사육 환경 가이드라인입니다.</p>
        </div>

        <div class="info-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px;">
            <div class="info-card" style="background: #0f172a; border: 1px solid #1e293b; border-radius: 12px; padding: 20px;">
                <div style="font-size: 12px; color: #f43f5e; font-weight: bold; margin-bottom: 5px;">TARANTULA GUIDE</div>
                <h3 style="color: #ffffff; font-size: 18px; font-weight: 700; margin-bottom: 12px;">인디언 오너멘탈 사육 표준</h3>
                <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px; font-size: 13px; color: #94a3b8;">
                    <li><strong style="color: #cbd5e1;">적정 온도:</strong> 26°C - 28°C (고온 다습 선호)</li>
                    <li><strong style="color: #cbd5e1;">적정 습도:</strong> 75% - 80%</li>
                    <li><strong style="color: #cbd5e1;">성격 및 성향:</strong> 나무 거주성 / 매우 빠르고 강한 독성 주의</li>
                    <li><strong style="color: #cbd5e1;">바닥재 추천:</strong> 코코피트 + 질석 혼합 분무 관리</li>
                </ul>
            </div>

            <div class="info-card" style="background: #0f172a; border: 1px solid #1e293b; border-radius: 12px; padding: 20px;">
                <div style="font-size: 12px; color: #f43f5e; font-weight: bold; margin-bottom: 5px;">CENTIPEDE GUIDE</div>
                <h3 style="color: #ffffff; font-size: 18px; font-weight: 700; margin-bottom: 12px;">지네강 (Scolopendra) 관리 매뉴얼</h3>
                <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px; font-size: 13px; color: #94a3b8;">
                    <li><strong style="color: #cbd5e1;">적정 온도:</strong> 24°C - 26°C</li>
                    <li><strong style="color: #cbd5e1;">적정 습도:</strong> 60% - 70% (과습 시 곰팡이 유발)</li>
                    <li><strong style="color: #cbd5e1;">피딩 주기:</strong> 아성체 기준 3-4일에 1회 밀웜 급여</li>
                    <li><strong style="color: #cbd5e1;">특이 사항:</strong> 탈출 본능이 매우 강하므로 락킹 사육장 필수</li>
                </ul>
            </div>
        </div>
    </div>
    `;
}