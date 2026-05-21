export function renderMyPage() {
    return `
    <div class="profile-container" style="display: grid; grid-template-columns: 320px 1fr; gap: 30px;">
        
        <div class="left-panel" style="display: flex; flex-direction: column; gap: 20px;">
            <div class="profile-card" style="background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 30px; text-align: center;">
                <div class="avatar-wrapper" style="position: relative; width: 120px; height: 120px; margin: 0 auto 20px;">
                    <img src="/uploads/default-avatar.png" class="avatar-img" id="profileDisplay" onerror="this.src='https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150'" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover; border: 2px solid #38bdf8; background: #1e293b;">
                    <label for="avatarFile" class="upload-label" style="position: absolute; bottom: 0; right: 0; background: #38bdf8; color: #0f172a; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer;"><i class="fa-solid fa-camera"></i></label>
                    <input type="file" id="avatarFile" accept="image/*" style="display: none;">
                </div>
                <div class="user-info">
                    <h3 id="profileNick" style="font-size: 20px; color: #ffffff; margin-bottom: 6px;">절지생태 연구원</h3>
                    <p id="profileEmail" style="color: #38bdf8; font-size: 13px; margin-bottom: 20px;">loading@hexatopia.node</p>
                    <button type="button" class="logout-btn" id="logoutBtn" style="width: 100%; background: #ef4444; color: white; border: none; padding: 12px; border-radius: 8px; font-weight: 600; cursor: pointer;">보안 로그아웃</button>
                </div>
            </div>

            <div class="stat-mini-box" style="background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 20px; text-align: center;">
                <h4 style="color: #94a3b8; font-size: 13px; margin-bottom: 10px;">나의 누적 관찰 종 수</h4>
                <p style="font-size: 28px; color: #deff9a; font-weight: bold;"><i class="fa-solid fa-spider"></i> 14 Species</p>
            </div>
        </div>

        <div class="main-data-panel" style="display: flex; flex-direction: column; gap: 30px;">
            
            <div class="form-panel" style="background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 30px;">
                <h2 style="font-size: 20px; color: #ffffff; margin-bottom: 8px; display: flex; align-items: center; gap: 10px;">
                    <i class="fa-solid fa-pen-to-square" style="color: #38bdf8;"></i> 새로운 발견 기록하기
                </h2>
                <p style="color: #94a3b8; font-size: 13px; margin-bottom: 20px;">현장에서 직접 목격하거나 촬영한 곤충 및 절지동물의 생태 데이터를 입력하세요.</p>
                
                <form id="observationForm" style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <div>
                        <label style="display: block; color: #94a3b8; font-size: 13px; margin-bottom: 8px;">1. 대분류 선택</label>
                        <select id="obsClass" style="width: 100%; background: #1e293b; border: 1px solid #334155; color: #ffffff; padding: 12px; border-radius: 8px; outline: none;">
                            <option value="Insects">육각아문: 곤충강 (나비, 딱정벌레, 벌 등)</option>
                            <option value="Arthropods">기타 절지동물 (거미강, 다지류, 갑각류 등)</option>
                        </select>
                    </div>
                    <div>
                        <label style="display: block; color: #94a3b8; font-size: 13px; margin-bottom: 8px;">2. 국명 또는 학명 입력</label>
                        <input type="text" id="obsName" placeholder="예: 무당벌레 또는 Harmonia axyridis" style="width: 100%; background: #1e293b; border: 1px solid #334155; color: #ffffff; padding: 12px; border-radius: 8px; outline: none;">
                    </div>
                    <div>
                        <label style="display: block; color: #94a3b8; font-size: 13px; margin-bottom: 8px;">3. 발견 위치 (지오텍스트)</label>
                        <input type="text" id="obsLocation" placeholder="예: 국립수목원 소리길 인근 산책로" style="width: 100%; background: #1e293b; border: 1px solid #334155; color: #ffffff; padding: 12px; border-radius: 8px; outline: none;">
                    </div>
                    <div>
                        <label style="display: block; color: #94a3b8; font-size: 13px; margin-bottom: 8px;">4. 관찰 상태 / 특이 사항</label>
                        <input type="text" id="obsStatus" placeholder="예: 활발하게 비행 중, 참나무 진액 흡즙 중" style="width: 100%; background: #1e293b; border: 1px solid #334155; color: #ffffff; padding: 12px; border-radius: 8px; outline: none;">
                    </div>
                    <div style="grid-column: span 2;">
                        <button type="submit" style="width: 100%; background: #38bdf8; color: #0f172a; border: none; padding: 14px; border-radius: 8px; font-weight: 700; cursor: pointer; transition: background 0.2s;">
                            <i class="fa-solid fa-cloud-arrow-up"></i> 국가 생태 데이터 허브에 등록하기
                        </button>
                    </div>
                </form>
            </div>

            <div class="data-panel" style="background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 30px;">
                <h2 style="font-size: 20px; margin-bottom: 20px; color: #ffffff; display: flex; align-items: center; gap: 10px;"><i class="fa-solid fa-leaf"></i> 나의 생태 관찰 도감 일지</h2>
                <table class="archive-table" style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr>
                            <th style="padding: 12px; background: #1e293b; color: #94a3b8; font-size: 14px; text-align: left;">분류군</th>
                            <th style="padding: 12px; background: #1e293b; color: #94a3b8; font-size: 14px; text-align: left;">생물 명칭</th>
                            <th style="padding: 12px; background: #1e293b; color: #94a3b8; font-size: 14px; text-align: left;">관찰 상태</th>
                            <th style="padding: 12px; background: #1e293b; color: #94a3b8; font-size: 14px; text-align: left;">관찰 지역</th>
                        </tr>
                    </thead>
                    <tbody id="observationTableBody">
                        <tr>
                            <td><span class="status-badge" style="background: rgba(222, 255, 154, 0.1); color: #deff9a; font-size: 12px; padding: 4px 8px; border-radius: 6px;">곤충강</span></td>
                            <td>남방노랑나비 <span style="font-size: 12px; color: #94a3b8; font-style: italic;">(Eurema hecabe)</span></td>
                            <td>번데기 용화 완료</td>
                            <td>서울 성동구 서울숲</td>
                        </tr>
                        <tr>
                            <td><span class="status-badge" style="background: rgba(56, 189, 248, 0.1); color: #38bdf8; font-size: 12px; padding: 4px 8px; border-radius: 6px;">절지동물</span></td>
                            <td>별늑대거미 <span style="font-size: 12px; color: #94a3b8; font-style: italic;">(Pardosa astrigera)</span></td>
                            <td>낙엽 층 지표면 배회 관찰</td>
                            <td>경기 광릉수목원</td>
                        </tr>
                    </tbody>
                </table>
            </div>

        </div>
    </div>
    `;
}