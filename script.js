// 全局变量
let currentUser = null;
let products = [];
let filteredProducts = [];
let currentCategory = 'all';
let searchKeyword = '';

// 页面加载完成后执行
window.addEventListener('DOMContentLoaded', () => {
    // 初始化商品数据
    initProducts();
    
    // 绑定事件
    bindEvents();
    
    // 检查是否已有登录状态
    checkLoginStatus();
});

// 初始化商品数据
function initProducts() {
    products = [
        {
            id: 1,
            name: '明日方舟通行认证',
            category: 'mrfz',
            price: 25,
            date: '2024-01-15',
            keywords: ['明日方舟', '通行认证', '通行证', '游戏周边'],
            image: 'https://img.alicdn.com/imgextra/i2/2206488662066/O1CN01B2TZ0X1R8HKkKWY3M_!!4611686018427383858-0-item_pic.jpg_.webp'
        },
        {
            id: 2,
            name: '《原神》特别嘟嘟可毛绒玩偶 Genshin',
            category: 'ys',
            price: 129,
            date: '2024-01-18',
            keywords: ['原神', '特别嘟嘟可', '毛绒玩具', '公仔'],
            image: 'https://img.alicdn.com/imgextra/i1/2208460416125/O1CN01EtIJ661v7IoCiIYrl_!!2208460416125.jpg'
        },
        {
            id: 3,
            name: '[全款]神里绫华·白鹭霜华Ver.1/7手办 Genshin',
            category: 'ys',
            price: 929,
            date: '2024-01-10',
            keywords: ['神里绫华', '白鹭霜华', '手办', '原神'],
            image: 'https://img.alicdn.com/imgextra/i3/2208460416125/O1CN01yHpTGo1v7IsD3wkVm_!!2208460416125.jpg'
        },
        {
            id: 4,
            name: '【崩坏3】星华邀梦系列马口铁徽章爱莉希雅琪亚娜 miHoYo',
            category: 'bhs',
            price: 15,
            date: '2024-01-20',
            keywords: ['崩坏3', '星华邀梦', '马口铁徽章', '爱莉希雅琪亚娜', 'miHoYo'],
            image: 'https://img.alicdn.com/imgextra/i1/3249253975/O1CN01nGdcPZ1fEbSra80Hy_!!4611686018427383383-0-item_pic.jpg_.webp'
        },
        {
            id: 5,
            name: '明日方舟角色徽章',
            category: 'mrfz',
            price: 599,
            date: '2024-01-05',
            keywords: ['明日方舟', '角色徽章', '吧唧', '游戏周边'],
            image: 'https://img.alicdn.com/imgextra/i2/2206488662066/O1CN01LjZcmG1R8HK9300XA_!!4611686018427383858-0-item_pic.jpg_.webp'
        },
        {
            id: 6,
            name: '温迪主题印象系列信封包 托特包 Genshin',
            category: 'ys',
            price: 249,
            date: '2024-01-22',
            keywords: ['温迪主题印象', '信封包', '托特包', '原神'],
            image: 'https://img.alicdn.com/imgextra/i2/2208460416125/O1CN01vS9ib71v7IqcMbOKp_!!2208460416125.jpg'
        },
        {
            id: 7,
            name: '【米哈游/崩坏：星穹铁道】呜呜一下系列呜呜伯拍拍小夜灯 miHoYo',
            category: 'xqtd',
            price: 129,
            date: '2024-01-12',
            keywords: ['崩坏：星穹铁道', '呜呜一下', '呜呜伯拍拍', '小夜灯', 'miHoYo'],
            image: 'https://img.alicdn.com/imgextra/i2/3249253975/O1CN0102o1Qa1fEbHNc6P3G_!!3249253975.jpg'
        },
        {
            id: 8,
            name: '【米哈游/崩坏3】牧场物语系列超级叠叠乐琪亚娜芽衣符华 miHoYo',
            category: 'bhs',
            price: 29.9,
            date: '2024-01-25',
            keywords: ['崩坏3', '牧场物语', '超级叠叠乐', '琪亚娜', '芽衣符华', 'miHoYo'],
            image: 'https://img.alicdn.com/imgextra/i1/3249253975/O1CN01ZsuFlT1fEbSbIV6N6_!!4611686018427383383-0-item_pic.jpg_.webp'
        },
        {
            id: 9,
            name: '明日方舟龙泡泡',
            category: 'mrfz',
            price: 98,
            date: '2024-01-08',
            keywords: ['明日方舟', '龙泡泡', '毛绒公仔', '玩具'],
            image: 'https://img.alicdn.com/imgextra/i2/2206488662066/O1CN01IQY8fI1R8H0i8aURj_!!0-item_pic.jpg_.webp'
        },
        {
            id: 10,
            name: '【米哈游/崩坏：星穹铁道】男生宿舍系列亚克力挂件 miHoYo',
            category: 'xqtd',
            price: 38,
            date: '2024-01-30',
            keywords: ['崩坏：星穹铁道', '男生宿舍', '亚克力挂件', 'miHoYo'],
            image: 'https://img.alicdn.com/imgextra/i1/3249253975/O1CN01MLUxNP1fEbSjWvsWb_!!4611686018427383383-0-item_pic.jpg_.webp'
        },
        {
            id: 11,
            name: '山山兔毛绒玩偶',
            category: 'mrfz',
            price: 58,
            date: '2024-01-01',
            keywords: ['明日方舟','山山兔', '毛绒玩偶', '游戏周边'],
            image: 'https://img.alicdn.com/imgextra/i1/2206488662066/O1CN01mFVYbs1R8HKi8QFua_!!4611686018427383858-0-item_pic.jpg_.webp'
        },
        {
            id: 12,
            name: '原神周年庆典系列徽章 Genshin',
            category: 'ys',
            price: 15,
            date: '2024-01-14',
            keywords: ['原神', '周年庆典', '徽章', '游戏周边'],
            image: 'https://img.alicdn.com/imgextra/i1/2208460416125/O1CN01GjAmDk1v7IzoaCnwp_!!4611686018427380861-0-item_pic.jpg_.webp'
        },
        {
            id: 13,
            name: '【联名商品】重返未来:1999 CUTER毛绒玩偶',
            category: 'cfwl',
            price: 79,
            date: '2024-01-14',
            keywords: ['重返未来:1999', 'CUTER', '毛绒玩偶', '联名'],
            image: 'https://img.alicdn.com/imgextra/i2/2215756708931/O1CN01cXRRiy2FqSKMBJpj5_!!2215756708931.jpg'
        },
        {
            id: 14,
            name: '重返未来：1999*能源储备*魔精转转摆件',
            category: 'cfwl',
            price: 79,
            date: '2024-01-14',
            keywords: ['重返未来:1999', '能源储备', '魔精转转摆件', '联名'],
            image: 'https://img.alicdn.com/imgextra/i3/2215756708931/O1CN01CbAsrS2FqSMkGaQUC_!!2215756708931.jpg'
        },
        {
            id: 15,
            name: '重返未来：1999*岁愿临门* 角色地垫&餐垫',
            category: 'cfwl',
            price: 49,
            date: '2024-01-14',
            keywords: ['重返未来:1999', '岁愿临门', '角色地垫', '餐垫', '联名'],
            image: 'https://img.alicdn.com/imgextra/i3/2215756708931/O1CN01zQLgW52FqSI5KfnpO_!!2215756708931.jpg'
        },
        {
            id: 16,
            name: '【物华弥新】谷雨 焕然之物系列 器者徽章套组 官方正版',
            category: 'whmx',
            price: 35,
            date: '2024-01-14',
            keywords: ['物华弥新', '谷雨', '焕然之物', '器者徽章套组', '官方正版'],
            image: 'https://img.alicdn.com/imgextra/i2/2213252243248/O1CN01Kt8Gzj1ZrdN5G1KsA_!!2213252243248.png_.webp'
        },
        {
            id: 17,
            name: '【物华弥新】华灯染夜 花焰初绽系列 拍立得套组 官方正版',
            category: 'whmx',
            price: 25,
            date: '2024-01-14',
            keywords: ['物华弥新', '华灯染夜', '花焰初绽', '拍立得套组', '官方正版'],
            image: 'https://img.alicdn.com/imgextra/i4/2213252243248/O1CN01LtwZzJ1ZrdWqAFVXX_!!2213252243248.jpg_.webp'
        },
        {
            id: 18,
            name: '【物华弥新】籁古新音 此乐弥新系列 音乐会限定周边 官方正版',
            category: 'whmx',
            price: 12,
            date: '2024-01-14',
            keywords: ['物华弥新', '籁古新音', '此乐弥新', '音乐会限定周边', '官方正版'],
            image: 'https://img.alicdn.com/imgextra/i1/2213252243248/O1CN01r7FQ8m1ZrdVE6WwgE_!!2213252243248.png_.webp'
        }
    ];
    
    // 按日期排序（最新的在前面）
    products.sort((a, b) => new Date(b.date) - new Date(a.date));
    filteredProducts = [...products];
}

// 绑定事件
function bindEvents() {
    // 登录相关事件
    const loginForm = document.getElementById('login-form');
    const getCodeBtn = document.getElementById('get-code');
    const loginContainer = document.getElementById('login-container');
    const mainContainer = document.getElementById('main-container');
    const logoutBtn = document.getElementById('logout-btn');
    
    // 商品相关事件
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const categoryBtns = document.querySelectorAll('.category-btn');
    
    // 登录表单提交
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleLogin();
    });
    
    // 获取验证码
    getCodeBtn.addEventListener('click', handleGetCode);
    
    // 退出登录
    logoutBtn.addEventListener('click', handleLogout);
    
    // 搜索功能
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // 分类筛选
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            handleCategoryChange(e.target.dataset.category);
        });
    });
}

// 处理获取验证码
function handleGetCode() {
    const phoneInput = document.getElementById('phone');
    const phone = phoneInput.value;
    const getCodeBtn = document.getElementById('get-code');
    
    // 简单的手机号验证
    if (!/^1[3-9]\d{9}$/.test(phone)) {
        alert('请输入正确的手机号');
        return;
    }
    
    // 模拟发送验证码
    alert(`验证码已发送至 ${phone}，验证码：123456`);
    
    // 倒计时功能
    let countdown = 60;
    getCodeBtn.disabled = true;
    getCodeBtn.textContent = `${countdown}秒后重新获取`;
    
    const timer = setInterval(() => {
        countdown--;
        getCodeBtn.textContent = `${countdown}秒后重新获取`;
        
        if (countdown <= 0) {
            clearInterval(timer);
            getCodeBtn.disabled = false;
            getCodeBtn.textContent = '获取验证码';
        }
    }, 1000);
}

// 处理登录
function handleLogin() {
    const phoneInput = document.getElementById('phone');
    const codeInput = document.getElementById('code');
    const phone = phoneInput.value;
    const code = codeInput.value;
    
    // 简单验证
    if (!/^1[3-9]\d{9}$/.test(phone)) {
        alert('请输入正确的手机号');
        return;
    }
    
    if (code !== '123456') {
        alert('验证码错误');
        return;
    }
    
    // 登录成功
    currentUser = { phone };
    
    // 保存登录状态到localStorage
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // 切换到主界面
    showMainInterface();
}

// 处理退出登录
function handleLogout() {
    // 清除登录状态
    currentUser = null;
    localStorage.removeItem('currentUser');
    
    // 切换到登录界面
    showLoginInterface();
}

// 处理搜索
function handleSearch() {
    const searchInput = document.getElementById('search-input');
    searchKeyword = searchInput.value.trim();
    filterProducts();
}

// 处理分类切换
function handleCategoryChange(category) {
    currentCategory = category;
    
    // 更新分类按钮状态
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
    
    filterProducts();
}

// 筛选商品
function filterProducts() {
    filteredProducts = products.filter(product => {
        // 分类筛选
        const categoryMatch = currentCategory === 'all' || product.category === currentCategory;
        
        // 关键词筛选
        const keywordMatch = searchKeyword === '' || 
            product.name.includes(searchKeyword) || 
            product.keywords.some(keyword => keyword.includes(searchKeyword));
        
        return categoryMatch && keywordMatch;
    });
    
    renderProducts();
}

// 渲染商品列表
function renderProducts() {
    const productList = document.getElementById('product-list');
    
    if (filteredProducts.length === 0) {
        productList.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; color: white; font-size: 18px; padding: 50px;">暂无商品</div>';
        return;
    }
    
    productList.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <img class="product-image" src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-category">${getCategoryName(product.category)}</div>
                <div class="product-price">¥${product.price}</div>
                <div class="product-date">上架日期：${product.date}</div>
            </div>
        </div>
    `).join('');
}

// 获取分类中文名称
function getCategoryName(category) {
    const categoryMap = {
        'mrfz': '明日方舟',
        'xqtd': '崩坏：星穹铁道',
        'bhs': '崩坏三',
        'ys': '原神',
        'cfwl': '重返未来:1999',
        'whmx': '物华弥新'
    };
    return categoryMap[category] || category;
}

// 显示主界面
function showMainInterface() {
    document.getElementById('login-container').style.display = 'none';
    document.getElementById('main-container').style.display = 'flex';
    
    // 更新用户信息
    document.getElementById('user-phone').textContent = currentUser.phone;
    
    // 渲染商品
    renderProducts();
}

// 显示登录界面
function showLoginInterface() {
    document.getElementById('main-container').style.display = 'none';
    document.getElementById('login-container').style.display = 'flex';
    
    // 清空表单
    document.getElementById('login-form').reset();
}

// 检查登录状态
function checkLoginStatus() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showMainInterface();
    } else {
        showLoginInterface();
    }
}