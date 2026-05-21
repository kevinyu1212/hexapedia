export function renderResources() {
    return `
    <div class="resources-wrapper" style="display: flex; flex-direction: column; gap: 30px;">
        <div class="page-header" style="background: linear-gradient(135deg, #0f2d26 0%, #0f172a 100%); padding: 40px; border-radius: 16px; border: 1px solid #14532d;">
            <h1 style="font-size: 26px; color: #ffffff; margin-bottom: 8px;"><i class="fa-solid fa-folder-open" style="color: #10b981;"></i> 학술 연구 자료실</h1>
            <p style="color: #94a3b8; font-size: 14px;">국내외 절지동물 연구 보고서, 시민 과학 조사 가이드라인 및 공공 학술 데이터를 다운로드할 수 있습니다.</p>
        </div>

        <div class="resources-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px;">
            <div class="resource-card" style="background: #0f172a; border: 1px solid #1e293b; padding: 20px; border-radius: 12px; display: flex; flex-direction: column; justify-content: space-between;">
                <div>
                    <span style="font-size: 11px; background: rgba(16, 185, 129, 0.1); color: #10b981; padding: 2px 6px; border-radius: 4px; font-weight: bold;">정부 공고</span>
                    <h3 style="color: #ffffff; font-size: 16px; margin: 10px 0 8px; font-weight: 700;">2026 개정 멸종위기 야생생물 무척추동물 지정 현황</h3>
                    <p style="color: #64748b; font-size: 13px; line-height: 1.5; margin-bottom: 15px;">환경부에서 고시한 멸종위기 곤충 및 절지동물 목록과 법적 보호 조치 요약집입니다.</p>
                </div>
                <button style="width: 100%; background: #1e293b; border: 1px solid #334155; color: #38bdf8; padding: 10px; border-radius: 8px; cursor: pointer; font-weight: 600;"><i class="fa-solid fa-file-pdf"></i> PDF 다운로드</button>
            </div>

            <div class="resource-card" style="background: #0f172a; border: 1px solid #1e293b; padding: 20px; border-radius: 12px; display: flex; flex-direction: column; justify-content: space-between;">
                <div>
                    <span style="font-size: 11px; background: rgba(56, 189, 248, 0.1); color: #38bdf8; padding: 2px 6px; border-radius: 4px; font-weight: bold;">시민과학 가이드</span>
                    <h3 style="color: #ffffff; font-size: 16px; margin: 10px 0 8px; font-weight: 700;">절지동물 현장 동정 및 지오태깅 매뉴얼 V1.2</h3>
                    <p style="color: #64748b; font-size: 13px; line-height: 1.5; margin-bottom: 15px;">야외 조사 시 생물의 스트레스를 최소화하며 초점을 맞춰 촬영하는 방법과 좌표 획득 지침서.</p>
                </div>
                <button style="width: 100%; background: #1e293b; border: 1px solid #334155; color: #38bdf8; padding: 10px; border-radius: 8px; cursor: pointer; font-weight: 600;"><i class="fa-solid fa-file-pdf"></i> 매뉴얼 받기</button>
            </div>
        </div>
    </div>
    `;
}