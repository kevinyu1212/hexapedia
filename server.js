const express = require('express');
const session = require('express-session'); 
const bodyParser = require('body-parser');
const path = require('path');
const crypto = require('crypto');
const mysql = require('mysql2/promise');

const app = express();
const PORT = 3000;

// ==========================================
// [세션 코어 인프라] - 세션 저장 세팅 최적화
// ==========================================
app.use(session({
    secret: 'hexatopia-quantum-secret-key', 
    resave: true,                            // 페이지 이동 시 세션 유지 보장
    saveUninitialized: true,                 // 쿠키 정상 발급 강제화
    cookie: {
        secure: false,                       // HTTP 환경 최적화
        httpOnly: true,                      
        maxAge: 1000 * 60 * 60 * 2            // 2시간 유지
    }
}));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// [글로벌 미들웨어] 모든 EJS 페이지가 공통으로 세션 데이터를 'session' 변수로 공유
app.use((req, res, next) => {
    res.locals.session = req.session;
    next();
});

const dbPool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'hexatopia_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

dbPool.getConnection()
    .then(conn => {
        console.log('✅ MySQL 데이터베이스 엔진과 성공적으로 동기화되었습니다. (포트: 3306)');
        conn.release();
    })
    .catch(err => {
        console.error('❌ MySQL 연결 실패:', err.message);
    });

function hashPassword(password, salt = null) {
    const currentSalt = salt || crypto.randomBytes(16).toString('hex');
    const hash = crypto.pbkdf2Sync(password, currentSalt, 1000, 64, 'sha512').toString('hex');
    return { salt: currentSalt, hash };
}

const liveReportTicker = [
    "🚨 [속보] 경기 가평군 부근 참사슴벌레 올해 첫 우화 관측 성공!",
    "📢 [알림] 강원 횡성 클러스터 내 넓적사슴벌레 대형종 군집 이동 포착",
    "⚡ [장터] 방금 전 '태극혈통' 극태 왕사슴벌레 신규 안심 분양 매물 등록 완료",
    "🔬 [학술] 제주도 지역 장수풍뎅이 발생 시기가 예년 대비 4일 단축되었습니다."
];

const contentDatabase = {
    feeds: [
        { id: 1, type: "사육기", author: "벅스마스터", title: "체장 85mm 왕사슴벌레 작출 성공기!", content: "균사 3병 째에 엄청난 무게를 보여주더니 결국 벽을 넘었습니다...", likes: 142 },
        { id: 2, type: "채집기", author: "인섹트헌터", title: "가평 깊은 산속 등화채집 현황", content: "현재 가로등 밑에서 사슴벌레 암컷 두 마리와 장수풍뎅이 한 마리 발견!", likes: 98 }
    ],
    mapPins: [
        { id: 1, species: "사슴벌레", locName: "강원도 횡성군", time: "방금 전", finder: "자연지기" }
    ]
};

// ==========================================
// [라우터 레이어]
// ==========================================
app.get('/', async (req, res) => {
    try {
        const [userRows] = await dbPool.query('SELECT COUNT(*) AS userCount FROM users');
        const dbUserCount = userRows[0].userCount;
        const [marketRows] = await dbPool.query('SELECT * FROM market_posts ORDER BY id DESC LIMIT 4');

        res.render('home', { 
            stats: { users: dbUserCount + 1240, insectsCount: 3840, marketVolume: "99.9 %" },
            trendingFeeds: contentDatabase.feeds,
            recentPins: contentDatabase.mapPins,
            premiumGoods: marketRows, 
            tickerNews: liveReportTicker
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Hexatopia 핵심 대시보드 로딩 중 DB 조회 에러 발생');
    }
});

app.post('/auth/register', async (req, res) => {
    const { username, password, nickname, hint } = req.body;
    try {
        const [existing] = await dbPool.query('SELECT id FROM users WHERE username = ?', [username]);
        if (existing.length > 0) return res.json({ success: false, message: "이미 사용 중인 연구원 아이디입니다." });
        const cryptoData = hashPassword(password);
        await dbPool.query('INSERT INTO users (username, password_hash, salt, nickname, hint) VALUES (?, ?, ?, ?, ?)', [username, cryptoData.hash, cryptoData.salt, nickname, hint]);
        res.json({ success: true, message: "연구원 등록이 완료되었습니다!" });
    } catch (err) { res.json({ success: false, message: "서버 내부 오류" }); }
});

app.post('/auth/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const [users] = await dbPool.query('SELECT * FROM users WHERE username = ?', [username]);
        if (users.length === 0) return res.json({ success: false, message: "정보가 없습니다." });
        const user = users[0];
        const verify = hashPassword(password, user.salt);
        if (verify.hash !== user.password_hash) return res.json({ success: false, message: "비밀번호 불일치" });
        
        req.session.isLoggedIn = true;
        req.session.uid = user.username;
        req.session.nickname = user.nickname;
        req.session.role = user.role;
        
        req.session.save((err) => {
            if (err) return res.json({ success: false, message: "세션 가드 동기화 실패" });
            res.json({ success: true, message: `${user.nickname}님 환영합니다!` });
        });
    } catch (err) { res.json({ success: false, message: "오류" }); }
});

app.get('/auth/logout', (req, res) => {
    req.session.destroy(() => {
        res.clearCookie('connect.sid');
        res.redirect('/');
    });
});

app.get('/user/mypage', (req, res) => {
    if (!req.session || !req.session.isLoggedIn) {
        return res.redirect('/?auth_required=true');
    }
    res.render('user/mypage');
});

app.get('/feeds', (req, res) => {
    res.render('feeds', {
        trendingFeeds: contentDatabase.feeds, 
        recentPins: contentDatabase.mapPins
    });
});

app.get('/market', (req, res) => {
    res.render('market', {
        premiumGoods: []
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Hexatopia 엔터프라이즈 [완벽 동기화 통합 커널] 구동 중 : http://localhost:${PORT}`);
});
