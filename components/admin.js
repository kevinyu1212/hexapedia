export function renderAdminPage() {
    return `
    <div class="admin-wrapper" style="display: flex; flex-direction: column; gap: 30px;">
        
        <div class="admin-header" style="background: linear-gradient(135deg, #451a03 0%, #0f172a 100%); padding: 40px; border-radius: 16px; border: 1px solid #7c2d12;">
            <h1 style="font-size: 26px; color: #ffffff; margin-bottom: 8px;"><i class="fa-solid fa-user-shield" style="color: #f97316;"></i> 시스템 데이터 검증 센터 (Admin)</h1>
            <p style="color: #94a3b8; font-size: 14px;">시민 과학자들이 제출한 곤충/절지동물 데이터의 학술적 무결성을 검증하고 플랫폼을 제어합니다.</p>
        </div>

        <div class="admin-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
            
            <div class="admin-box" style="background: #0f172a; border: 1px solid #1e293b; padding: 24px; border-radius: 16px;">
                <h3 style="font-size: 18px; color: #ffffff; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;"><i class="fa-solid fa-file-shield" style="color: #f97316;"></i> 동정 및 관찰 검증 승인 대기 (3건)</h3>
                <table class="archive-table" style="width: 100%; border-collapse: collapse; font-size: 13px;">
                    <thead>
                        <tr style="background: #1e293b; color: #94a3b8;"><th style="padding: 10px;">제출자</th><th style="padding: 10px;">제안 명칭</th><th style="padding: 10px;">액션</th></tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom: 1px solid #1e293b;">
                            <td style="padding: 10px;">지리산탐험가</td>
                            <td>한국땅거미 <span style="color:#94a3b8; font-style:italic;">(Atypus karschi)</span></td>
                            <td style="padding: 10px;"><button style="background:#22c55e; color:#0f172a; border:none; padding:4px 8px; border-radius:4px; font-weight:bold; cursor:pointer;">최종 승인</button></td>
                        </tr>
                        <tr style="border-bottom: 1px solid #1e293b;">
                            <td style="padding: 10px;">바이오필리아</td>
                            <td>붉은산꽃하늘소 <span style="color:#94a3b8; font-style:italic;">(Corymbia rubra)</span></td>
                            <td style="padding: 10px;"><button style="background:#22c55e; color:#0f172a; border:none; padding:4px 8px; border-radius:4px; font-weight:bold; cursor:pointer;">최종 승인</button></td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div class="admin-box" style="background: #0f172a; border: 1px solid #1e293b; padding: 24px; border-radius: 16px;">
                <h3 style="font-size: 18px; color: #ffffff; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;"><i class="fa-solid fa-chart-line" style="color: #38bdf8;"></i> 플랫폼 핵심 시스템 원격 제어</h3>
                <div style="display: flex; flex-direction: column; gap: 12px;">
                    <button style="width: 100%; background: #1e293b; border: 1px solid #334155; color: #ffffff; padding: 12px; text-align: left; border-radius: 8px; cursor: pointer;">⚡ 멸종위기 야생생물 II급 지오태그 보호 마스킹 활성화</button>
                    <button style="width: 100%; background: #1e293b; border: 1px solid #334155; color: #ffffff; padding: 12px; text-align: left; border-radius: 8px; cursor: pointer;">📂 공공 생태 데이터 포털(GBIF) API 전송 로그 확인</button>
                </div>
            </div>

        </div>
    </div>
    `;
}