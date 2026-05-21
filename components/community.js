export function renderCommunity() {
    return `
    <div class="community-wrapper" style="display: flex; flex-direction: column; gap: 30px;">
        
        <div class="community-header" style="background: linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%); padding: 40px; border-radius: 16px; border: 1px solid #1e293b;">
            <h1 style="font-size: 26px; color: #ffffff; margin-bottom: 8px;"><i class="fa-solid fa-comments" style="color: #38bdf8;"></i> 실시간 생태 관찰 피드</h1>
            <p style="color: #94a3b8; font-size: 14px;">전국의 시민 과학자들과 실시간으로 소통하며 미확인 절지동물의 종명을 함께 찾아보세요.</p>
        </div>

        <div class="feed-grid" style="display: grid; grid-template-columns: 1fr 340px; gap: 30px;">
            
            <div class="timeline-stream" style="display: flex; flex-direction: column; gap: 24px;">
                
                <div class="feed-card" style="background: #0f172a; border: 1px solid #22d3ee; border-radius: 16px; padding: 24px;">
                    <div class="card-top" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                        <div class="user-meta" style="display: flex; align-items: center; gap: 10px;">
                            <div style="width: 36px; height: 36px; background: #334155; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #38bdf8;"><i class="fa-solid fa-user-astronaut"></i></div>
                            <div>
                                <h4 style="color: #ffffff; font-size: 14px;">지리산탐험가</h4>
                                <span style="color: #64748b; font-size: 12px;">방금 전 · 전남 구례군</span>
                            </div>
                        </div>
                        <span class="badge" style="background: rgba(34, 211, 238, 0.1); color: #22d3ee; padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: bold;"><i class="fa-solid fa-circle-question"></i> 종 동정 요청</span>
                    </div>
                    <p style="color: #e2e8f0; font-size: 15px; line-height: 1.6; margin-bottom: 15px;">계곡 주변 바위 틈에서 발견한 거미인데 크기가 상당합니다. 늑대거미 종류 같은데 정확한 학명이나 국명을 아시는 연구원 계신가요?</p>
                    <div class="feed-img-holder" style="width: 100%; height: 240px; background: #1e293b; border-radius: 12px; overflow: hidden; margin-bottom: 15px;">
                        <img src="https://images.unsplash.com/photo-1502481851512-e9e2529bbbf9?w=600" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.8;">
                    </div>
                    <div class="feed-interactions" style="border-top: 1px solid #1e293b; padding-top: 15px; display: flex; gap: 20px; color: #94a3b8; font-size: 14px;">
                        <span style="cursor: pointer;"><i class="fa-solid fa-dna"></i> 분석 동의 4</span>
                        <span style="cursor: pointer; color: #38bdf8;"><i class="fa-solid fa-comment-dots"></i> 전문 의견 답변 2개</span>
                    </div>
                </div>

                <div class="feed-card" style="background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 24px;">
                    <div class="card-top" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                        <div class="user-meta" style="display: flex; align-items: center; gap: 10px;">
                            <div style="width: 36px; height: 36px; background: #334155; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #deff9a;"><i class="fa-solid fa-microscope"></i></div>
                            <div>
                                <h4 style="color: #ffffff; font-size: 14px;">바이오필리아</h4>
                                <span style="color: #64748b; font-size: 12px;">30분 전 · 경북 영주시</span>
                            </div>
                        </div>
                        <span class="badge" style="background: rgba(222, 255, 154, 0.1); color: #deff9a; padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: bold;">관찰 확정 (곤충강)</span>
                    </div>
                    <p style="color: #e2e8f0; font-size: 15px; line-height: 1.6; margin-bottom: 5px;"><strong>홍단딱정벌레 <span style="font-style: italic; color: #94a3b8;">(Coptolabrus smaragdinus)</span></strong></p>
                    <p style="color: #94a3b8; font-size: 14px; margin-bottom: 15px;">야간 트랩 조사 중 발견. 금속성 보라색 광택이 아주 강하게 도는 개체입니다. 참나무 수액 인근 낙엽 층에서 활발하게 포식 활동 중이었습니다.</p>
                    <div class="feed-interactions" style="border-top: 1px solid #1e293b; padding-top: 15px; display: flex; gap: 20px; color: #94a3b8; font-size: 14px;">
                        <span style="cursor: pointer;"><i class="fa-solid fa-dna"></i> 가치 있어요 12</span>
                        <span style="cursor: pointer;"><i class="fa-solid fa-comment-dots"></i> 댓글 0</span>
                    </div>
                </div>

            </div>

            <div class="side-widgets" style="display: flex; flex-direction: column; gap: 20px;">
                <div class="widget-box" style="background: #0f172a; border: 1px solid #1e293b; padding: 20px; border-radius: 16px;">
                    <h3 style="font-size: 15px; color: #ffffff; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;"><i class="fa-solid fa-fire" style="color: #ef4444;"></i> 미해결 동정 요청 건</h3>
                    <ul style="list-style: none; display: flex; flex-direction: column; gap: 12px; font-size: 13px;">
                        <li style="display: flex; justify-content: space-between;"><a href="#" style="color: #e2e8f0; text-decoration: none;">북한산 인근 전갈붙이 종류?</a> <span style="color: #ef4444;">[의견 5]</span></li>
                        <li style="display: flex; justify-content: space-between;"><a href="#" style="color: #e2e8f0; text-decoration: none;">동굴 천장에서 발견된 그리마 종류</a> <span style="color: #94a3b8;">[의견 1]</span></li>
                        <li style="display: flex; justify-content: space-between;"><a href="#" style="color: #e2e8f0; text-decoration: none;">이 하늘소 유충 종류가 맞나요?</a> <span style="color: #ef4444;">[의견 3]</span></li>
                    </ul>
                </div>
            </div>

        </div>
    </div>
    `;
}