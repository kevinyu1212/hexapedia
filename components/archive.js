export function renderArchive() {
    return `
    <div class="archive-wrapper" style="display: flex; flex-direction: column; gap: 30px;">
        <div class="page-header" style="background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); padding: 40px; border-radius: 16px; border: 1px solid #334155;">
            <h1 style="font-size: 26px; color: #ffffff; margin-bottom: 8px;"><i class="fa-solid fa-book-atlas" style="color: #38bdf8;"></i> 한반도 절지동물 오픈 도감</h1>
            <p style="color: #94a3b8; font-size: 14px;">시민 과학자들이 직접 수집하고 학술 검증을 통과한 격리된 디지털 생태 표본 아카이브입니다.</p>
        </div>

        <div class="archive-filters" style="background: #0f172a; border: 1px solid #1e293b; padding: 15px 20px; border-radius: 12px; display: flex; gap: 15px; align-items: center;">
            <span style="color: #94a3b8; font-size: 13px; font-weight: 600;">분류군 필터:</span>
            <button style="background: #38bdf8; color: #0f172a; border: none; padding: 6px 14px; border-radius: 20px; font-weight: bold; font-size: 12px; cursor: pointer;">전체보기</button>
            <button style="background: #1e293b; color: #94a3b8; border: 1px solid #334155; padding: 6px 14px; border-radius: 20px; font-size: 12px; cursor: pointer;">나비목</button>
            <button style="background: #1e293b; color: #94a3b8; border: 1px solid #334155; padding: 6px 14px; border-radius: 20px; font-size: 12px; cursor: pointer;">딱정벌레목</button>
            <button style="background: #1e293b; color: #94a3b8; border: 1px solid #334155; padding: 6px 14px; border-radius: 20px; font-size: 12px; cursor: pointer;">거미목</button>
        </div>

        <div class="specimen-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 24px;">
            
            <div class="specimen-card" style="background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; overflow: hidden; transition: transform 0.2s;">
                <div style="width: 100%; height: 160px; background: #1e293b;">
                    <img src="https://images.unsplash.com/photo-1551244072-5d12893278ab?w=300" style="width: 100%; height: 100%; object-fit: cover;">
                </div>
                <div style="padding: 16px;">
                    <div style="font-size: 11px; color: #10b981; font-weight: bold; margin-bottom: 4px;">호랑나비과</div>
                    <h4 style="color: #ffffff; font-size: 15px; font-weight: 700; margin-bottom: 2px;">호랑나비</h4>
                    <p style="color: #64748b; font-size: 12px; font-style: italic; margin-bottom: 10px;">Papilio xuthus</p>
                    <div style="font-size: 11px; color: #94a3b8; border-top: 1px solid #1e293b; padding-top: 8px;">확정 관찰 건수: <span style="color:#10b981; font-weight:bold;">124건</span></div>
                </div>
            </div>

            <div class="specimen-card" style="background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; overflow: hidden; transition: transform 0.2s;">
                <div style="width: 100%; height: 160px; background: #1e293b;">
                    <img src="https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=300" style="width: 100%; height: 100%; object-fit: cover;">
                </div>
                <div style="padding: 16px;">
                    <div style="font-size: 11px; color: #38bdf8; font-weight: bold; margin-bottom: 4px;">무당거미과</div>
                    <h4 style="color: #ffffff; font-size: 15px; font-weight: 700; margin-bottom: 2px;">무당거미</h4>
                    <p style="color: #64748b; font-size: 12px; font-style: italic; margin-bottom: 10px;">Trichonephila clavata</p>
                    <div style="font-size: 11px; color: #94a3b8; border-top: 1px solid #1e293b; padding-top: 8px;">확정 관찰 건수: <span style="color:#38bdf8; font-weight:bold;">89건</span></div>
                </div>
            </div>

        </div>
    </div>
    `;
}