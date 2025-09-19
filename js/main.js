// 主要JavaScript功能
document.addEventListener('DOMContentLoaded', function() {
    // 页面初始化
    initMobileMenu();
    initVideoOptimization();
    
    // 根据当前页面初始化特定功能
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'community.html') {
        initCommunityPage();
    } else if (currentPage === 'workflows.html') {
        initWorkflowsPage();
    } else if (currentPage === 'cases.html') {
        initCasesPage();
    } else if (currentPage === 'faq.html') {
        initFaqPage();
    }
});

// 视频优化功能
function initVideoOptimization() {
    const videos = document.querySelectorAll('video');
    
    videos.forEach(video => {
        // 添加错误处理
        video.addEventListener('error', function(e) {
            console.log('视频加载错误，请检查视频文件是否存在');
        });
        
        // 添加加载开始事件
        video.addEventListener('loadstart', function(e) {
            console.log('视频开始加载');
        });
        
        // 添加可以播放事件
        video.addEventListener('canplay', function(e) {
            console.log('视频可以开始播放');
        });
        
        // 添加暂停事件处理
        video.addEventListener('pause', function(e) {
            console.log('视频暂停');
        });
        
        // 添加播放事件处理
        video.addEventListener('play', function(e) {
            console.log('视频开始播放');
        });
        
        // 添加时间更新事件（用于跳转检测）
        let lastTime = 0;
        video.addEventListener('timeupdate', function(e) {
            const currentTime = video.currentTime;
            // 检测是否发生了跳转（时间差大于2秒）
            if (Math.abs(currentTime - lastTime) > 2) {
                console.log('检测到视频跳转，这可能会导致连接重新建立');
            }
            lastTime = currentTime;
        });
    });
}

// 移动端导航菜单初始化
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // 关闭移动端菜单
                if (mobileMenu) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });
}

// 社群页面特定功能
function initCommunityPage() {
    // 基础功能初始化
    console.log('Community page initialized');
}

// 工作流页面特定功能
function initWorkflowsPage() {
    console.log('Workflows page initialized');
}

// 用户案例页面特定功能
function initCasesPage() {
    console.log('Cases page initialized');
}

// FAQ页面特定功能
function initFaqPage() {
    console.log('FAQ page initialized');
}

// 加入社群弹窗功能
function showJoinModal() {
    const modal = document.getElementById('joinModal');
    if (modal) {
        modal.classList.remove('hidden');
        // 不需要设置display，因为CSS类已经包含了flex
    }
}

function closeJoinModal() {
    const modal = document.getElementById('joinModal');
    if (modal) {
        modal.classList.add('hidden');
        // 不需要设置display，hidden类会处理
    }
}

function closeContactModal() {
    const modal = document.getElementById('contactModal');
    if (modal) {
        modal.classList.add('hidden');
        // 不需要设置display，hidden类会处理
    }
}

// 显示第一张图弹窗
function showFirstImageModal() {
    const modal = document.getElementById('firstImageModal');
    if (modal) {
        modal.classList.remove('hidden');
        // 不需要设置display，因为CSS类已经包含了flex
    }
}

// 关闭第一张图弹窗
function closeFirstImageModal() {
    const modal = document.getElementById('firstImageModal');
    if (modal) {
        modal.classList.add('hidden');
        // 不需要设置display，hidden类会处理
    }
}

// 显示第二张图弹窗
function showSecondImageModal() {
    const modal = document.getElementById('secondImageModal');
    if (modal) {
        modal.classList.remove('hidden');
        // 不需要设置display，因为CSS类已经包含了flex
    }
}

// 关闭第二张图弹窗
function closeSecondImageModal() {
    const modal = document.getElementById('secondImageModal');
    if (modal) {
        modal.classList.add('hidden');
        // 不需要设置display，hidden类会处理
    }
}

// 支付弹窗功能
function closePaymentModal() {
    const modal = document.getElementById('paymentModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// 微信弹窗功能
function showWechatModal() {
    const modal = document.getElementById('wechatModal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeWechatModal() {
    const modal = document.getElementById('wechatModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// 联系我弹窗功能
function showContactModal() {
    const modal = document.getElementById('contactModal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

window.onclick = function(event) {
    // 点击模态框外部关闭模态框
    const modals = ['joinModal', 'contactModal', 'firstImageModal', 'secondImageModal', 'paymentModal', 'wechatModal', 'qqModal', 'emailModal', 'bilibiliModal', 'tiktokModal', 'videoModal'];
    
    modals.forEach(modalId => {
        const modal = document.getElementById(modalId);
        if (modal && event.target === modal) {
            modal.classList.add('hidden');
            if (modalId === 'videoModal') {
                document.body.style.overflow = 'auto';
                const video = modal.querySelector('video');
                if (video) {
                    video.pause();
                }
            }
        }
    });
}

// 社交媒体弹窗功能
function showQQModal() {
    const modal = document.getElementById('qqModal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeQQModal() {
    const modal = document.getElementById('qqModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function showEmailModal() {
    const modal = document.getElementById('emailModal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeEmailModal() {
    const modal = document.getElementById('emailModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function showBilibiliModal() {
    const modal = document.getElementById('bilibiliModal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeBilibiliModal() {
    const modal = document.getElementById('bilibiliModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function showTiktokModal() {
    const modal = document.getElementById('tiktokModal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeTiktokModal() {
    const modal = document.getElementById('tiktokModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function showXiaohongshuModal() {
    const modal = document.getElementById('xiaohongshuModal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeXiaohongshuModal() {
    const modal = document.getElementById('xiaohongshuModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// 视频弹窗功能
function showVideoModal() {
    const modal = document.getElementById('videoModal');
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        // 重置视频状态
        resetVideoState();
    }
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
        // 暂停视频播放并重置状态
        const video = modal.querySelector('video');
        if (video) {
            video.pause();
            video.currentTime = 0;
        }
        resetVideoState();
    }
}

// 重置视频状态
function resetVideoState() {
    const videoCover = document.getElementById('videoCover');
    const video = document.getElementById('main-video');
    const loading = document.getElementById('videoLoading');
    
    if (videoCover) videoCover.classList.remove('hidden');
    if (video) video.classList.add('hidden');
    if (loading) loading.classList.add('hidden');
}

// 开始播放视频
function startVideo() {
    const videoCover = document.getElementById('videoCover');
    const video = document.getElementById('main-video');
    const loading = document.getElementById('videoLoading');
    
    // 隐藏封面，显示加载状态
    if (videoCover) videoCover.classList.add('hidden');
    if (loading) loading.classList.remove('hidden');
    
    // 开始加载视频
    if (video) {
        video.load(); // 重新加载视频
        
        // 监听视频加载完成事件
        video.addEventListener('canplay', function() {
            if (loading) loading.classList.add('hidden');
            video.classList.remove('hidden');
            video.play().catch(function(error) {
                console.error('视频播放失败:', error);
                // 如果自动播放失败，仍然显示视频控件让用户手动播放
                if (loading) loading.classList.add('hidden');
                video.classList.remove('hidden');
            });
        }, { once: true });
        
        // 监听视频加载错误
        video.addEventListener('error', function() {
            console.error('视频加载失败');
            if (loading) loading.classList.add('hidden');
            // 显示错误信息或回到封面
            resetVideoState();
        }, { once: true });
    }
}

// 复制工作流资料
function copyWorkflowMaterial() {
    const button = event.target;
    const originalText = button.textContent;
    const originalClass = button.className;
    
    // 禁用按钮
    button.disabled = true;
    button.className = 'bg-gray-400 text-white px-4 py-2 rounded cursor-not-allowed';
    
    const workflowLink = 'https://bwk87dpiz9.feishu.cn/wiki/XtT3wnbA9i5YF2kYFQtc8IHDnFc';
    navigator.clipboard.writeText(workflowLink).then(function() {
        button.textContent = '已复制';
        
        // 2秒后恢复按钮状态
        setTimeout(function() {
            button.disabled = false;
            button.textContent = originalText;
            button.className = originalClass;
        }, 2000);
    }).catch(function(err) {
        console.error('复制失败: ', err);
        button.textContent = '复制失败';
        
        // 2秒后恢复按钮状态
        setTimeout(function() {
            button.disabled = false;
            button.textContent = originalText;
            button.className = originalClass;
        }, 2000);
    });
}

// 复制邮箱地址
function copyEmail() {
    const button = event.target;
    const originalText = button.textContent;
    const originalClass = button.className;
    const email = 'yangyang@aigc.com';
    
    // 禁用按钮
    button.disabled = true;
    button.className = 'bg-gray-400 text-white px-4 py-2 rounded cursor-not-allowed';
    
    navigator.clipboard.writeText(email).then(function() {
        button.textContent = '邮箱已复制';
        
        // 2秒后恢复按钮状态
        setTimeout(function() {
            button.disabled = false;
            button.textContent = originalText;
            button.className = originalClass;
        }, 2000);
    }, function(err) {
        console.error('复制失败: ', err);
        button.textContent = '邮箱复制失败';
        
        // 2秒后恢复按钮状态
        setTimeout(function() {
            button.disabled = false;
            button.textContent = originalText;
            button.className = originalClass;
        }, 2000);
    });
}

// 背景轮播功能
let currentSlide = 0;
const totalSlides = 3;
let carouselInterval;

// 初始化轮播
function initCarousel() {
    // 开始自动轮播，间隔5秒
    carouselInterval = setInterval(nextSlide, 5000);
}

// 下一张图片
function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
}

// 跳转到指定图片
function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
    
    // 重置自动轮播
    clearInterval(carouselInterval);
    carouselInterval = setInterval(nextSlide, 5000);
}

// 更新轮播显示
function updateCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    // 预加载下一张图片
    const nextIndex = (currentSlide + 1) % totalSlides;
    const nextSlide = slides[nextIndex];
    if (nextSlide) {
        const nextImg = nextSlide.querySelector('img');
        if (nextImg && !nextImg.complete) {
            nextImg.loading = 'eager';
        }
    }
    
    slides.forEach((slide, index) => {
        if (index === currentSlide) {
            slide.classList.add('active');
            // 强制重绘以确保平滑过渡
            slide.offsetHeight;
        } else {
            slide.classList.remove('active');
        }
    });
    
    indicators.forEach((indicator, index) => {
        if (index === currentSlide) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

// 页面加载完成后初始化轮播
document.addEventListener('DOMContentLoaded', function() {
    // 延迟初始化轮播，确保DOM完全加载
    setTimeout(initCarousel, 1000);
});