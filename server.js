const express = require('express');
const session = require('express-session'); 
const bodyParser = require('body-parser');
const path = require('path');
const crypto = require('crypto');
const mysql = require('mysql2/promise');
const multer = require('multer');

const app = express();
const PORT = 3000;

app.use(session({
    secret: 'hexatopia-quantum-secret-key', 
    resave: true,                            
    saveUninitialized: true,                 
    cookie: { secure: false, httpOnly: true, maxAge: 1000 * 60 * 60 * 2 }
}));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use((req, res, next) => {
    res.locals.session = req.session;
    next();
});

const dbPool = mysql.createPool({
    host: 'localhost', user: 'root', password: '1234', database: 'hexatopia_db',
    waitForConnections: true, connectionLimit: 10, queueLimit: 0
});

// 모든 버전을 지원하는 표준 정보 스키마 컬럼 검증 엔진
dbPool.getConnection()
    .then(async (conn) => {
        console.log('✅ MySQL 데이터베이스 엔진과 성공적으로 동기화되었습니다. (포트: 3306)');
        try {
            const [columns] = await conn.query(`
                SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS 
                WHERE TABLE_SCHEMA = 'hexatopia_db' AND TABLE_NAME = 'users' AND COLUMN_NAME = 'profile_image'
            `);
            if (columns.length === 0) {
                await conn.query(`ALTER TABLE users ADD COLUMN profile_image VARCHAR(255) DEFAULT '/uploads/avatars/default-avatar.png'`);
                console.log('🛡️ [DB 스키마] profile_image 컬럼이 정상 이식되었습니다.');
            } else {
                console.log('🛡️ [DB 스키마] profile_image 컬럼 무결성 검증 통과.');
            }
        } catch (schemaErr) {
            console.error('❌ 스키마 업데이트 중 오류:', schemaErr.message);
        }
        conn.release();
    })
    .catch(err => { console.error('❌ MySQL 연결 실패:', err.message); });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'public/uploads/avatars/'),
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'avatar-' + req.session.uid + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage, limits: { fileSize: 5 * 1024 * 1024 } });

function hashPassword(password, salt = null) {
    const currentSalt = salt || crypto.randomBytes(16).toString('hex');
    const hash = crypto.pbkdf2Sync(password, currentSalt, 1000, 64, 'sha512').toString('hex');
    return { salt: currentSalt, hash };
}

app.get('/', async (req, res) => {
    try {
        const [userRows] = await dbPool.query('SELECT COUNT(*) AS userCount FROM users');
        res.render('home', { 
            stats: { users: userRows[0].userCount + 1240, insectsCount: 3840, marketVolume: "99.9 %" },
            trendingFeeds: [], recentPins: [], premiumGoods: [], tickerNews: ["🚨 [속보] 참사슴벌레 올해 첫 우화 관측 성공!"]
        });
    } catch (err) { res.status(500).send('대시보드 에러'); }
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
        req.session.profileImage = user.profile_image || '/uploads/avatars/default-avatar.png';
        
        req.session.save(() => res.json({ success: true }));
    } catch (err) { res.json({ success: false }); }
});

app.get('/auth/logout', (req, res) => {
    req.session.destroy(() => { res.clearCookie('connect.sid'); res.redirect('/'); });
});

app.get('/user/mypage', async (req, res) => {
    if (!req.session || !req.session.isLoggedIn) return res.redirect('/?auth_required=true');
    try {
        const [rows] = await dbPool.query('SELECT username, nickname, role, profile_image FROM users WHERE username = ?', [req.session.uid]);
        res.render('user/mypage', { user: rows[0] });
    } catch (err) { res.status(500).send('마이페이지 에러'); }
});

app.post('/user/upload-avatar', upload.single('avatar'), async (req, res) => {
    if (!req.session || !req.session.isLoggedIn) return res.status(401).json({ success: false });
    const profileImageUrl = '/uploads/avatars/' + req.file.filename;
    try {
        await dbPool.query('UPDATE users SET profile_image = ? WHERE username = ?', [profileImageUrl, req.session.uid]);
        req.session.profileImage = profileImageUrl;
        req.session.save(() => res.json({ success: true, imageUrl: profileImageUrl }));
    } catch (err) { res.status(500).json({ success: false }); }
});

app.get('/feeds', (req, res) => res.render('feeds', { trendingFeeds: [], recentPins: [] }));
app.get('/market', (req, res) => res.render('market', { premiumGoods: [] }));

app.listen(PORT, () => console.log(`🚀 Hexatopia 엔터프라이즈 구동 중 : http://localhost:${PORT}`));
