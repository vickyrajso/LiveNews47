const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Fake news data
const news = [
    { id: 1, title: 'Breaking: Major Development in National Politics', content: 'This is a breaking news story about major political developments happening across the country. The political landscape is changing rapidly with new alliances forming and key decisions being made that will impact millions of citizens.', excerpt: 'Major political developments unfolding across the nation.', views: 1250, published_at: new Date() },
    { id: 2, title: 'India Wins Cricket World Cup', content: 'In a thrilling final match, the Indian cricket team has won the World Cup! The team showed exceptional performance throughout the tournament and brought glory to the nation. Fans across the country are celebrating this historic victory with fireworks and festivities.', excerpt: 'Historic victory for India.', views: 890, published_at: new Date() },
    { id: 3, title: 'New Technology Revolutionizing Smartphones', content: 'A groundbreaking new technology is set to change how we use smartphones forever. Industry experts predict this innovation will make current devices obsolete within years.', excerpt: 'Revolutionary smartphone technology announced.', views: 567, published_at: new Date() },
    { id: 4, title: 'Bihar Government Announces New Policies', content: 'The Bihar state government has announced several new policies aimed at boosting economic growth. These initiatives focus on education, infrastructure, and job creation for youth.', excerpt: 'Comprehensive new policies unveiled.', views: 432, published_at: new Date() },
    { id: 5, title: 'Global Climate Summit Concludes', content: 'World leaders have reached historic agreements at the Global Climate Summit. New commitments to reduce carbon emissions and invest in renewable energy were announced.', excerpt: 'Historic climate agreements reached.', views: 678, published_at: new Date() },
    { id: 6, title: 'Indian Economy Shows Strong Growth', content: 'India\'s economy continues to show strong growth numbers this quarter. Experts remain optimistic about future prospects with increased investments and consumer spending.', excerpt: 'Strong growth indicators.', views: 345, published_at: new Date() }
];

// Middleware
app.use(express.static('public'));
app.use(express.json());

// API Routes
app.get('/api/news', (req, res) => {
    res.json({ news: news });
});

app.get('/api/trending-news', (req, res) => {
    const trending = [...news].sort((a, b) => b.views - a.views).slice(0, 5);
    res.json(trending);
});

app.get('/api/breaking-news', (req, res) => {
    const breaking = news.slice(0, 3);
    res.json(breaking);
});

app.get('/api/categories', (req, res) => {
    const categories = [
        { id: 1, name: 'India', slug: 'india' },
        { id: 2, name: 'Bihar', slug: 'bihar' },
        { id: 3, name: 'World', slug: 'world' },
        { id: 4, name: 'Sports', slug: 'sports' },
        { id: 5, name: 'Technology', slug: 'technology' }
    ];
    res.json(categories);
});

// Serve HTML pages
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/news/:id', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'news-post.html'));
});

// Admin Page
app.get('/admin', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>LiveNews47 - Admin Panel</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body { font-family: 'Segoe UI', Arial, sans-serif; background: #f0f2f5; }
                .login-container { min-height: 100vh; display: flex; justify-content: center; align-items: center; background: linear-gradient(135deg, #e74c3c, #2c3e50); }
                .login-box { background: white; padding: 40px; border-radius: 10px; box-shadow: 0 5px 20px rgba(0,0,0,0.2); width: 100%; max-width: 400px; }
                .login-box h2 { color: #e74c3c; text-align: center; margin-bottom: 30px; }
                .login-box input { width: 100%; padding: 12px; margin: 10px 0; border: 1px solid #ddd; border-radius: 5px; font-size: 16px; }
                .login-box button { width: 100%; padding: 12px; background: #e74c3c; color: white; border: none; border-radius: 5px; font-size: 16px; cursor: pointer; }
                .login-box button:hover { background: #c0392b; }
                .error { color: red; text-align: center; margin-top: 10px; }
                .dashboard { max-width: 1200px; margin: 20px auto; padding: 20px; }
                .admin-nav { background: white; padding: 15px 20px; border-radius: 8px; margin-bottom: 20px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
                .admin-nav a { color: #e74c3c; text-decoration: none; margin-right: 25px; font-weight: bold; font-size: 16px; }
                .admin-nav a:hover { text-decoration: underline; }
                .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 30px; }
                .stat-card { background: white; padding: 20px; border-radius: 8px; text-align: center; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
                .stat-number { font-size: 36px; font-weight: bold; color: #e74c3c; }
                .stat-label { color: #666; margin-top: 5px; }
                .news-table { background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
                .news-table h3 { padding: 15px 20px; margin: 0; border-bottom: 1px solid #eee; }
                table { width: 100%; border-collapse: collapse; }
                th, td { padding: 12px 15px; text-align: left; border-bottom: 1px solid #eee; }
                th { background: #2c3e50; color: white; font-weight: 600; }
                .btn { padding: 5px 12px; margin: 0 3px; border: none; border-radius: 4px; cursor: pointer; font-size: 13px; }
                .btn-edit { background: #3498db; color: white; }
                .btn-delete { background: #e74c3c; color: white; }
                .form-container { background: white; padding: 25px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
                .form-container h3 { margin-bottom: 20px; color: #2c3e50; }
                .form-group { margin-bottom: 15px; }
                .form-group label { display: block; margin-bottom: 5px; font-weight: 500; color: #333; }
                .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; font-size: 14px; }
                .form-group textarea { height: 150px; resize: vertical; }
                .form-group input[type="checkbox"] { width: auto; margin-right: 10px; }
                .submit-btn { background: #e74c3c; color: white; padding: 12px 25px; border: none; border-radius: 5px; cursor: pointer; font-size: 16px; }
                .submit-btn:hover { background: #c0392b; }
            </style>
        </head>
        <body>
            <div id="loginPage" class="login-container">
                <div class="login-box">
                    <h2>LiveNews47 Admin</h2>
                    <form onsubmit="login(event)">
                        <input type="text" id="username" placeholder="Username" required>
                        <input type="password" id="password" placeholder="Password" required>
                        <button type="submit">Login</button>
                        <div id="loginError" class="error"></div>
                    </form>
                </div>
            </div>
            
            <div id="dashboardPage" style="display:none;">
                <div class="dashboard">
                    <div class="admin-nav">
                        <a href="#" onclick="showPage('dashboard')">📊 Dashboard</a>
                        <a href="#" onclick="showPage('news')">📰 All News</a>
                        <a href="#" onclick="showPage('add')">➕ Add News</a>
                        <a href="#" onclick="logout()">🚪 Logout</a>
                    </div>
                    <div id="pageContent"></div>
                </div>
            </div>
            
            <script>
                const ADMIN_USER = { username: 'admin', password: 'admin123' };
                
                function login(event) {
                    event.preventDefault();
                    const username = document.getElementById('username').value;
                    const password = document.getElementById('password').value;
                    
                    if (username === ADMIN_USER.username && password === ADMIN_USER.password) {
                        localStorage.setItem('adminLoggedIn', 'true');
                        document.getElementById('loginPage').style.display = 'none';
                        document.getElementById('dashboardPage').style.display = 'block';
                        showPage('dashboard');
                    } else {
                        document.getElementById('loginError').innerText = 'Invalid username or password';
                    }
                }
                
                function logout() {
                    localStorage.removeItem('adminLoggedIn');
                    document.getElementById('loginPage').style.display = 'flex';
                    document.getElementById('dashboardPage').style.display = 'none';
                }
                
                if (localStorage.getItem('adminLoggedIn') === 'true') {
                    document.getElementById('loginPage').style.display = 'none';
                    document.getElementById('dashboardPage').style.display = 'block';
                    showPage('dashboard');
                }
                
                async function showPage(page) {
                    const content = document.getElementById('pageContent');
                    
                    if (page === 'dashboard') {
                        const res = await fetch('/api/news');
                        const data = await res.json();
                        const totalViews = data.news.reduce((sum, n) => sum + n.views, 0);
                        
                        content.innerHTML = \`
                            <div class="stats-grid">
                                <div class="stat-card"><div class="stat-number">\${data.news.length}</div><div class="stat-label">Total News</div></div>
                                <div class="stat-card"><div class="stat-number">\${totalViews}</div><div class="stat-label">Total Views</div></div>
                                <div class="stat-card"><div class="stat-number">5</div><div class="stat-label">Categories</div></div>
                                <div class="stat-card"><div class="stat-number">0</div><div class="stat-label">Pending Comments</div></div>
                            </div>
                            <div class="news-table">
                                <h3>📰 Recent News</h3>
                                <table>
                                    <thead><tr><th>ID</th><th>Title</th><th>Views</th><th>Actions</th></tr></thead>
                                    <tbody id="recentNewsTable"></tbody>
                                </table>
                            </div>
                        \`;
                        
                        const tbody = document.getElementById('recentNewsTable');
                        tbody.innerHTML = data.news.slice(0, 5).map(n => \`
                            <tr>
                                <td>\${n.id}</td>
                                <td>\${n.title.substring(0, 60)}...</td>
                                <td>\${n.views}</td>
                                <td>
                                    <button class="btn btn-edit" onclick="editNews(\${n.id})">Edit</button>
                                    <button class="btn btn-delete" onclick="deleteNews(\${n.id})">Delete</button>
                                </td>
                            </tr>
                        \`).join('');
                        
                    } else if (page === 'news') {
                        const res = await fetch('/api/news');
                        const data = await res.json();
                        content.innerHTML = \`
                            <div class="news-table">
                                <h3>📰 All News Articles</h3>
                                <table>
                                    <thead><tr><th>ID</th><th>Title</th><th>Views</th><th>Status</th><th>Actions</th></tr></thead>
                                    <tbody id="allNewsTable"></tbody>
                                </table>
                            </div>
                        \`;
                        
                        const tbody = document.getElementById('allNewsTable');
                        tbody.innerHTML = data.news.map(n => \`
                            <tr>
                                <td>\${n.id}</td>
                                <td>\${n.title.substring(0, 60)}...</td>
                                <td>\${n.views}</td>
                                <td><span style="color:green;">Published</span></td>
                                <td>
                                    <button class="btn btn-edit" onclick="editNews(\${n.id})">Edit</button>
                                    <button class="btn btn-delete" onclick="deleteNews(\${n.id})">Delete</button>
                                </td>
                            </tr>
                        \`).join('');
                        
                    } else if (page === 'add') {
                        content.innerHTML = \`
                            <div class="form-container">
                                <h3>➕ Add New News Article</h3>
                                <form id="addNewsForm">
                                    <div class="form-group">
                                        <label>Title *</label>
                                        <input type="text" id="title" required>
                                    </div>
                                    <div class="form-group">
                                        <label>Category</label>
                                        <select id="category">
                                            <option>India</option><option>Bihar</option><option>World</option>
                                            <option>Sports</option><option>Technology</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label>Excerpt (Short Description)</label>
                                        <textarea id="excerpt" rows="3"></textarea>
                                    </div>
                                    <div class="form-group">
                                        <label>Full Content *</label>
                                        <textarea id="content" rows="8" required></textarea>
                                    </div>
                                    <div class="form-group">
                                        <label><input type="checkbox" id="isBreaking"> Mark as Breaking News</label>
                                    </div>
                                    <button type="submit" class="submit-btn">Publish News</button>
                                </form>
                            </div>
                        \`;
                        
                        document.getElementById('addNewsForm').addEventListener('submit', addNews);
                    }
                }
                
                function addNews(event) {
                    event.preventDefault();
                    const title = document.getElementById('title').value;
                    const content = document.getElementById('content').value;
                    
                    if (title && content) {
                        alert('✅ News added successfully! (Demo Mode)');
                        document.getElementById('addNewsForm').reset();
                    } else {
                        alert('❌ Please fill Title and Content');
                    }
                }
                
                function editNews(id) {
                    alert('✏️ Edit feature - Will be available in full version');
                }
                
                function deleteNews(id) {
                    if (confirm('⚠️ Are you sure you want to delete this news?')) {
                        alert('🗑️ News deleted! (Demo Mode)');
                    }
                }
            </script>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log('');
    console.log('========================================');
    console.log('   🚀 LiveNews47 Server Started!');
    console.log('========================================');
    console.log('   📱 Website: http://localhost:' + PORT);
    console.log('   🔐 Admin:   http://localhost:' + PORT + '/admin');
    console.log('   👤 Login:   admin / admin123');
    console.log('========================================');
    console.log('   Press Ctrl+C to stop server');
    console.log('========================================');
    console.log('');
});