export function renderLabCommunity() {
    return `
    <div class="lab-community-wrapper" style="display: flex; flex-direction: column; gap: 30px;">
        <div class="page-header" style="background: linear-gradient(135deg, #4c0519 0%, #0f172a 100%); padding: 40px; border-radius: 16px; border: 1px solid #881337;">
            <h1 style="font-size: 26px; color: #ffffff; margin-bottom: 8px;"><i class="fa-solid fa-flask-vial" style="color: #f43f5e;"></i> 사육 & 표본 커뮤니티</h1>
            <p style="color: #94a3b8; font-size: 14px;">실내 사육 개체의 성장 기록, 피딩/메이팅 노하우 및 정밀 표본 제작 테크닉을 공유하는 공간입니다.</p>
        </div>

        <div class="feed-container" style="display: flex; flex-direction: column; gap: 20px; max-width: 800px;">
            <div class="feed-card" style="background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 20px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <div style="width: 35px; height: 35px; background: #f43f5e; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 12px;">H1</div>
                        <div>
                            <h4 style="color: #ffffff; font-size: 14px;">헤라클레스_랩</h4>
                            <span style="color: #64748b; font-size: 11px;">5분 전 · 사육 기록</span>
                        </div>
                    </div>
                    <span style="font-size: 11px; background: rgba(244, 63, 94, 0.1); color: #f43f5e; padding: 3px 8px; border-radius: 4px; font-weight: bold;">딱정벌레목</span>
                </div>
                <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6; margin-bottom: 15px;">종충 헤라클레스 장수풍뎅이 유충 유정란 해체했습니다! 이번 사이클 온도 25도 고정으로 인큐베이팅 시작합니다. 메이팅 확률 대성공이네요.</p>
                <div style="display: flex; gap: 15px; color: #64748b; font-size: 13px; border-top: 1px solid #1e293b; padding-top: 12px;">
                    <span><i class="fa-regular fa-thumbs-up"></i> 좋아요 18</span>
                    <span><i class="fa-regular fa-comment"></i> 댓글 4</span>
                </div>
            </div>

            <div class="feed-card" style="background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 20px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <div style="width: 35px; height: 35px; background: #a855f7; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 12px;">T2</div>
                        <div>
                            <h4 style="color: #ffffff; font-size: 14px;">타란툴라독</h4>
                            <span style="color: #64748b; font-size: 11px;">2시간 전 · 표본 아카이브</span>
                        </div>
                    </div>
                    <span style="font-size: 11px; background: rgba(168, 85, 247, 0.1); color: #a855f7; padding: 3px 8px; border-radius: 4px; font-weight: bold;">거미강</span>
                </div>
                <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6; margin-bottom: 15px;">자연사한 팜포베우스 안틸레스 핑크토 건조 표본 핀 작업 완료했습니다. 발색 보존을 위해 아세톤 탈지 공정 진행했는데 깔끔하게 뽑혔네요.</p>
                <div style="display: flex; gap: 15px; color: #64748b; font-size: 13px; border-top: 1px solid #1e293b; padding-top: 12px;">
                    <span><i class="fa-regular fa-thumbs-up"></i> 좋아요 32</span>
                    <span><i class="fa-regular fa-comment"></i> 댓글 11</span>
                </div>
            </div>
        </div>
    </div>
    `;
}