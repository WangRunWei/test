// ========================================
// 极速科技汽车官网 - JavaScript交互功能
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initNavigation();
    initMobileMenu();
    initScrollEffects();
    initModelFilter();
    initConfigureModal();
    initAuthForms();
    initAnimations();
    initDynamicEffects();
});

// ========================================
// 导航功能
// ========================================
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    const navbar = document.getElementById('navbar');

    // 导航点击事件
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetPage = this.getAttribute('data-page');
            const targetId = this.getAttribute('href');

            // 移除所有active类
            navLinks.forEach(l => l.classList.remove('active'));
            pages.forEach(p => p.classList.remove('active'));

            // 添加active类到当前项
            this.classList.add('active');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.classList.add('active');
            }

            // 滚动到顶部
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // 关闭移动端菜单
            const navMenu = document.querySelector('.nav-menu');
            navMenu.classList.remove('active');

            // 更新URL
            history.pushState(null, '', targetId);
        });
    });

    // 滚动效果 - 导航栏背景
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // 处理浏览器后退/前进
    window.addEventListener('popstate', function() {
        const hash = window.location.hash || '#home';
        const targetPage = hash.substring(1);

        navLinks.forEach(l => l.classList.remove('active'));
        pages.forEach(p => p.classList.remove('active'));

        const activeLink = document.querySelector(`[data-page="${targetPage}"]`);
        const targetElement = document.querySelector(hash);

        if (activeLink) activeLink.classList.add('active');
        if (targetElement) targetElement.classList.add('active');

        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 初始化页面
    const initialHash = window.location.hash || '#home';
    const initialPage = initialHash.substring(1);

    navLinks.forEach(l => l.classList.remove('active'));
    pages.forEach(p => p.classList.remove('active'));

    const initialLink = document.querySelector(`[data-page="${initialPage}"]`);
    const initialElement = document.querySelector(initialHash);

    if (initialLink) initialLink.classList.add('active');
    if (initialElement) initialElement.classList.add('active');
}

// ========================================
// 移动端菜单
// ========================================
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

    // 点击菜单项后关闭菜单
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });
}

// ========================================
// 滚动效果
// ========================================
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 观察所有需要动画的元素
    const animatedElements = document.querySelectorAll('.model-card, .tech-card, .service-card, .process-step');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ========================================
// 车型筛选
// ========================================
function initModelFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const modelCards = document.querySelectorAll('.model-detail-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');

            // 更新按钮状态
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // 筛选卡片
            modelCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ========================================
// 选配弹窗
// ========================================
function initConfigureModal() {
    const modal = document.getElementById('configureModal');
    const configureBtns = document.querySelectorAll('.btn-configure');
    const closeBtn = document.querySelector('.modal-close');
    const colorBtns = document.querySelectorAll('.color-btn');
    const materialBtns = document.querySelectorAll('.material-btn');
    const optionCheckboxes = document.querySelectorAll('.options-list input[type="checkbox"]');

    // 打开弹窗
    configureBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // 关闭弹窗
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // 点击背景关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // ESC键关闭
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // 颜色选择
    colorBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            colorBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 材质选择
    materialBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            materialBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 选项价格计算
    const priceAmount = document.querySelector('.price-amount');
    let basePrice = 899000;

    optionCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updatePrice);
    });

    materialBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            updatePrice();
        });
    });

    function updatePrice() {
        let total = basePrice;

        // 计算材质价格
        const activeMaterial = document.querySelector('.material-btn.active');
        if (activeMaterial) {
            const materialPrice = activeMaterial.querySelector('.material-price').textContent;
            const price = parseInt(materialPrice.replace(/[^\d]/g, '')) || 0;
            total += price;
        }

        // 计算选项价格
        optionCheckboxes.forEach(checkbox => {
            if (checkbox.checked) {
                const price = parseInt(checkbox.getAttribute('data-price')) || 0;
                total += price;
            }
        });

        // 更新显示
        if (priceAmount) {
            priceAmount.textContent = '¥ ' + total.toLocaleString();
        }
    }
}

// ========================================
// 登录注册表单
// ========================================
function initAuthForms() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    // 登录表单
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            const remember = document.getElementById('remember').checked;

            // 模拟登录
            if (email && password) {
                // 显示成功消息
                showNotification('登录成功！欢迎回来', 'success');

                // 保存登录状态
                if (remember) {
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('userEmail', email);
                }

                // 跳转到首页
                setTimeout(() => {
                    window.location.href = '#home';
                    document.querySelector('[data-page="home"]').click();
                }, 1500);
            }
        });
    }

    // 注册表单
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('register-name').value;
            const phone = document.getElementById('register-phone').value;
            const email = document.getElementById('register-email').value;
            const password = document.getElementById('register-password').value;
            const confirm = document.getElementById('register-confirm').value;
            const agree = document.getElementById('agree-terms').checked;

            // 验证
            if (!name || !phone || !email || !password || !confirm) {
                showNotification('请填写所有必填项', 'error');
                return;
            }

            if (password !== confirm) {
                showNotification('两次输入的密码不一致', 'error');
                return;
            }

            if (password.length < 6) {
                showNotification('密码长度至少6位', 'error');
                return;
            }

            if (!agree) {
                showNotification('请同意用户协议和隐私政策', 'error');
                return;
            }

            // 模拟注册
            showNotification('注册成功！即将跳转到登录页', 'success');

            setTimeout(() => {
                window.location.href = '#login';
                document.querySelector('[data-page="login"]').click();
            }, 2000);
        });
    }

    // 忘记密码
    const forgotPasswordLink = document.querySelector('.forgot-password');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('重置密码链接已发送到您的邮箱', 'success');
        });
    }
}

// ========================================
// 通知系统 - 小米极简风格
// ========================================
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // 添加样式 - 小米风格
    Object.assign(notification.style, {
        position: 'fixed',
        top: '90px',
        right: '20px',
        padding: '14px 20px',
        background: type === 'success' ? '#00C853' :
                    type === 'error' ? '#F44336' :
                    '#FF6900',
        color: '#FFFFFF',
        borderRadius: '8px',
        fontWeight: '500',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.12)',
        zIndex: '10000',
        animation: 'slideInRight 0.3s ease',
        maxWidth: '320px',
        fontSize: '0.95rem'
    });

    // 添加动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(350px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(350px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // 3秒后移除
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ========================================
// 动画效果
// ========================================
function initAnimations() {
    // 数字动画
    const statNumbers = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                const number = parseFloat(text.replace(/[^\d.]/g, ''));
                const suffix = text.replace(/[\d.]/g, '');

                animateNumber(target, 0, number, 2000, suffix);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => observer.observe(stat));

    function animateNumber(element, start, end, duration, suffix = '') {
        const range = end - start;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // 使用easeOutEx缓动函数
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = start + range * easeProgress;

            // 格式化数字
            let displayNumber;
            if (suffix === '%') {
                displayNumber = current.toFixed(1) + suffix;
            } else if (suffix === '秒') {
                displayNumber = Math.round(current) + suffix;
            } else {
                displayNumber = current.toFixed(2) + suffix;
            }

            element.textContent = displayNumber;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    // 悬停效果
    const cards = document.querySelectorAll('.model-card, .tech-card, .service-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ========================================
// 动态效果 - 小米极简风格
// ========================================
function initDynamicEffects() {
    // 简化的卡片悬停效果
    const cards = document.querySelectorAll('.model-card, .tech-card, .service-card, .model-detail-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // 打字机效果 - 简化版
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const text = heroSubtitle.textContent;
        heroSubtitle.textContent = '';

        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                heroSubtitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 80);
            }
        }

        // 延迟启动打字机效果
        setTimeout(typeWriter, 800);
    }

    // 滚动进度条 - 小米橙色
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 2px;
        background: #FF6900;
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });

    // 按钮点击波纹效果 - 简化版
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.4);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.5s ease-out;
                pointer-events: none;
            `;

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 500);
        });
    });

    // 添加波纹动画
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(3);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // 汽车图标动画 - 简化版
    const carIcons = document.querySelectorAll('.car-icon');
    carIcons.forEach((icon, index) => {
        icon.style.animationDelay = `${index * 0.15}s`;
    });

    // 技术卡片图标特效 - 简化版
    const techCards = document.querySelectorAll('.tech-card');
    techCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.tech-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1)';
                icon.style.transition = 'transform 0.2s ease';
            }
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.tech-icon');
            if (icon) {
                icon.style.transform = 'scale(1)';
            }
        });
    });

    // 页面加载动画 - 简化版
    document.body.style.opacity = '0';
    window.addEventListener('load', function() {
        document.body.style.transition = 'opacity 0.3s ease';
        document.body.style.opacity = '1';
    });
}

// ========================================
// 性能优化 - 懒加载
// ========================================
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ========================================
// 工具函数
// ========================================
// 防抖函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 节流函数
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 本地存储助手
const storage = {
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('存储失败:', e);
        }
    },

    get(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (e) {
            console.error('读取失败:', e);
            return null;
        }
    },

    remove(key) {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.error('删除失败:', e);
        }
    }
};

// ========================================
// 控制台彩蛋
// ========================================
console.log('%c⚡ 极速科技 - 未来已来 ⚡', 'font-size: 20px; color: #00f5ff; font-weight: bold; text-shadow: 0 0 10px #00f5ff;');
console.log('%c欢迎来到极速科技汽车官网！', 'font-size: 14px; color: #7b68ee;');
console.log('%c我们正在寻找热爱创新的你，加入我们重新定义未来出行！', 'font-size: 12px; color: #b8b8d1;');
console.log('%c📧 联系我们: hr@jisutech.com', 'font-size: 12px; color: #6e7287;');