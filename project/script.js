// Dark Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const savedTheme = localStorage.getItem('theme') || 'light';

// Language Switcher
const languageSwitcher = document.getElementById('languageSwitcher');
const savedLang = localStorage.getItem('lang') || 'en';

const translations = {
  en: {
    'nav.home': 'Home',
    'nav.features': 'Features',
    'nav.pricing': 'Pricing',
    'nav.testimonials': 'Testimonials',
    'nav.contact': 'Contact',
    'nav.getStarted': 'Get Started',

    'hero.badgeNew': 'New',
    'hero.badgeText': 'AI-powered insights just launched',
    'hero.titleLine1': 'Build Faster.',
    'hero.titleLine2': 'Launch Smarter.',
    'hero.subtitle': 'The complete SaaS platform for modern teams. Ship faster, collaborate better, scale effortlessly.',
    'hero.startTrial': 'Start Free Trial',
    'hero.watchDemo': 'Watch demo',

    'features.title': 'Powerful Features',
    'features.subtitle': 'Everything you need to succeed',

    'about.title': 'Why Choose SaaSify?',
    'about.subtitle': 'We\'ve built the platform trusted by thousands of teams worldwide. Proven, reliable, and continuously evolving.',
    'about.viewPricing': 'View Pricing Plans',

    'pricing.title': 'Simple, Transparent Pricing',
    'pricing.subtitle': 'Choose the plan that\'s right for you',

    'testimonials.title': 'Loved by Teams',
    'testimonials.subtitle': 'See what our customers have to say',

    'team.title': 'Meet Our Team',
    'team.subtitle': 'The people building the product — designers, engineers and customer champions.',

    'cta.title': 'Ready to Transform Your Workflow?',
    'cta.subtitle': 'Join thousands of teams already using SaaSify.',
    'cta.startTrial14': 'Start Free Trial (14 days)',
    'cta.scheduleDemo': 'Schedule Demo',
    'cta.caption': 'No credit card required • Full access • Cancel anytime',

    'auth.backToSite': 'Back to site',
    'auth.badge': 'Secure workspace',
    'auth.title': 'Sign in to your workspace',
    'auth.description': 'Access your dashboard, manage your team and track performance – all in one place.',
    'auth.welcome': 'Welcome back',
    'auth.subtitle': 'Sign in with your email to continue.',
    'auth.emailLabel': 'Work email',
    'auth.passwordLabel': 'Password',
    'auth.forgotPassword': 'Forgot password?',
    'auth.keepSignedIn': 'Keep me signed in',
    'auth.signInButton': 'Sign in',
    'auth.orContinue': 'or continue with',
    'auth.newHere': 'New to SaaSify?',
    'auth.createAccount': 'Create an account',

    'signup.goToSignInTop': 'Sign in',
    'signup.badge': '14-day free trial',
    'signup.sideTitle': 'Create your SaaSify workspace',
    'signup.sideSubtitle': 'Spin up a new workspace for your team in minutes. No credit card required.',
    'signup.title': 'Create your account',
    'signup.subtitle': 'Start your free trial in a few steps.',
    'signup.fullName': 'Full name',
    'signup.workEmail': 'Work email',
    'signup.company': 'Company or team name',
    'signup.password': 'Password',
    'signup.confirmPassword': 'Confirm password',
    'signup.teamSize': 'Team size',
    'signup.termsText': 'I agree to the Terms of Service and Privacy Policy.',
    'signup.submit': 'Create account & start trial',
    'signup.haveAccount': 'Already have an account?',
    'signup.signIn': 'Sign in',

    'dashboard.backTop': 'Back to landing',
    'dashboard.badge': 'Demo sign-in successful',
    'dashboard.title': 'Welcome to your workspace',
    'dashboard.subtitle': 'This is a demo dashboard screen shown after a fake sign-in. You can replace this with your real app later.',
    'dashboard.backToLanding': 'Go back to landing page'
  },
  th: {
    'nav.home': 'หน้าแรก',
    'nav.features': 'ฟีเจอร์',
    'nav.pricing': 'ราคา',
    'nav.testimonials': 'คำชมลูกค้า',
    'nav.contact': 'ติดต่อเรา',
    'nav.getStarted': 'เริ่มต้นใช้งาน',

    'hero.badgeNew': 'ใหม่',
    'hero.badgeText': 'ฟีเจอร์ AI ช่วยวิเคราะห์เปิดให้ลองแล้ว',
    'hero.titleLine1': 'สร้างได้เร็วขึ้น',
    'hero.titleLine2': 'ปล่อยใช้งานได้ฉลาดขึ้น',
    'hero.subtitle': 'แพลตฟอร์ม SaaS ครบวงจรสำหรับทีมยุคใหม่ ทำงานร่วมกันง่าย ขยายระบบได้สบาย.',
    'hero.startTrial': 'เริ่มทดลองใช้ฟรี',
    'hero.watchDemo': 'ดูวิดีโอเดโม',

    'features.title': 'ฟีเจอร์ทรงพลัง',
    'features.subtitle': 'ทุกอย่างที่ทีมคุณต้องการเพื่อความสำเร็จ',

    'about.title': 'ทำไมต้องเลือก SaaSify?',
    'about.subtitle': 'แพลตฟอร์มที่ทีมหลายพันทีมทั่วโลกไว้วางใจ เสถียร เชื่อถือได้ และพัฒนาอย่างต่อเนื่อง.',
    'about.viewPricing': 'ดูแพ็กเกจราคา',

    'pricing.title': 'แพ็กเกจราคาที่เรียบง่าย โปร่งใส',
    'pricing.subtitle': 'เลือกแพ็กเกจที่เหมาะกับคุณ',

    'testimonials.title': 'ทีมต่าง ๆ รักเรา',
    'testimonials.subtitle': 'มาดูว่าลูกค้าพูดถึงเราอย่างไร',

    'team.title': 'ทีมงานของเรา',
    'team.subtitle': 'ผู้อยู่เบื้องหลังผลิตภัณฑ์ — นักออกแบบ วิศวกร และทีมซัพพอร์ตลูกค้า.',

    'cta.title': 'พร้อมยกระดับการทำงานของทีมคุณหรือยัง?',
    'cta.subtitle': 'เข้าร่วมกับอีกหลายพันทีมที่ใช้งาน SaaSify อยู่แล้ววันนี้.',
    'cta.startTrial14': 'เริ่มทดลองใช้ฟรี 14 วัน',
    'cta.scheduleDemo': 'นัดสาธิตการใช้งาน',
    'cta.caption': 'ไม่ต้องใช้บัตรเครดิต • ใช้งานครบทุกฟีเจอร์ • ยกเลิกได้ทุกเมื่อ',

    'auth.backToSite': 'กลับไปหน้าแรก',
    'auth.badge': 'เวิร์กสเปซที่ปลอดภัย',
    'auth.title': 'เข้าสู่เวิร์กสเปซของคุณ',
    'auth.description': 'เข้าถึงแดชบอร์ด จัดการทีม และติดตามผลงานได้ในที่เดียว.',
    'auth.welcome': 'ยินดีต้อนรับกลับมา',
    'auth.subtitle': 'ลงชื่อเข้าใช้ด้วยอีเมลเพื่อไปต่อ.',
    'auth.emailLabel': 'อีเมลทำงาน',
    'auth.passwordLabel': 'รหัสผ่าน',
    'auth.forgotPassword': 'ลืมรหัสผ่าน?',
    'auth.keepSignedIn': 'ให้ฉันอยู่ในระบบต่อไป',
    'auth.signInButton': 'เข้าสู่ระบบ',
    'auth.orContinue': 'หรือเข้าสู่ระบบด้วย',
    'auth.newHere': 'ยังไม่มีบัญชี SaaSify?',
    'auth.createAccount': 'สร้างบัญชีใหม่',

    'signup.goToSignInTop': 'เข้าสู่ระบบ',
    'signup.badge': 'ทดลองใช้ฟรี 14 วัน',
    'signup.sideTitle': 'สร้างเวิร์กสเปซ SaaSify ของคุณ',
    'signup.sideSubtitle': 'ตั้งค่าเวิร์กสเปซสำหรับทีมได้ภายในไม่กี่นาที โดยไม่ต้องใช้บัตรเครดิต.',
    'signup.title': 'สร้างบัญชีของคุณ',
    'signup.subtitle': 'เริ่มทดลองใช้ฟรีได้ในไม่กี่ขั้นตอน.',
    'signup.fullName': 'ชื่อ–นามสกุล',
    'signup.workEmail': 'อีเมลทำงาน',
    'signup.company': 'ชื่อบริษัทหรือทีม',
    'signup.password': 'รหัสผ่าน',
    'signup.confirmPassword': 'ยืนยันรหัสผ่าน',
    'signup.teamSize': 'ขนาดทีม',
    'signup.termsText': 'ฉันยอมรับเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัว',
    'signup.submit': 'สร้างบัญชีและเริ่มทดลองใช้ฟรี',
    'signup.haveAccount': 'มีบัญชีอยู่แล้ว?',
    'signup.signIn': 'เข้าสู่ระบบ',

    'dashboard.backTop': 'กลับไปหน้าแรก',
    'dashboard.badge': 'เข้าสู่ระบบเดโมสำเร็จ',
    'dashboard.title': 'ยินดีต้อนรับสู่เวิร์กสเปซของคุณ',
    'dashboard.subtitle': 'นี่คือหน้าตัวอย่างหลังเข้าสู่ระบบแบบจำลอง คุณสามารถแทนที่ด้วยแอปจริงของคุณได้ภายหลัง.',
    'dashboard.backToLanding': 'กลับไปหน้า Landing'
  },
  zh: {
    'nav.home': '首页',
    'nav.features': '功能',
    'nav.pricing': '价格方案',
    'nav.testimonials': '客户评价',
    'nav.contact': '联系我们',
    'nav.getStarted': '开始使用',

    'hero.badgeNew': '新品',
    'hero.badgeText': '全新 AI 分析功能已上线',
    'hero.titleLine1': '更快构建。',
    'hero.titleLine2': '更聪明上线。',
    'hero.subtitle': '为现代团队打造的一体化 SaaS 平台，更快交付，更好协作，轻松扩展。',
    'hero.startTrial': '开始免费试用',
    'hero.watchDemo': '观看演示',

    'features.title': '强大的功能',
    'features.subtitle': '助你取得成功的一切',

    'about.title': '为什么选择 SaaSify？',
    'about.subtitle': '获得全球数千支团队的信赖，稳定可靠并持续进化的平台。',
    'about.viewPricing': '查看价格方案',

    'pricing.title': '简单透明的价格',
    'pricing.subtitle': '选择最适合你的方案',

    'testimonials.title': '深受团队喜爱',
    'testimonials.subtitle': '看看客户是如何评价我们的',

    'team.title': '认识我们的团队',
    'team.subtitle': '打造产品的人 —— 设计师、工程师与客户成功团队。',

    'cta.title': '准备好升级你的团队协作了吗？',
    'cta.subtitle': '立即加入已经在使用 SaaSify 的成千上万支团队。',
    'cta.startTrial14': '开始 14 天免费试用',
    'cta.scheduleDemo': '预约产品演示',
    'cta.caption': '无需信用卡 • 全功能访问 • 随时取消',

    'auth.backToSite': '返回首页',
    'auth.badge': '安全工作区',
    'auth.title': '登录到你的工作区',
    'auth.description': '在一个地方访问仪表盘、管理团队并跟踪表现。',
    'auth.welcome': '欢迎回来',
    'auth.subtitle': '使用邮箱登录以继续。',
    'auth.emailLabel': '工作邮箱',
    'auth.passwordLabel': '密码',
    'auth.forgotPassword': '忘记密码？',
    'auth.keepSignedIn': '保持登录状态',
    'auth.signInButton': '登录',
    'auth.orContinue': '或使用以下方式继续',
    'auth.newHere': '还没有 SaaSify 账号？',
    'auth.createAccount': '创建账号',

    'signup.goToSignInTop': '登录',
    'signup.badge': '14 天免费试用',
    'signup.sideTitle': '创建你的 SaaSify 工作区',
    'signup.sideSubtitle': '几分钟内为你的团队创建工作区，无需信用卡。',
    'signup.title': '创建你的账号',
    'signup.subtitle': '几步之内开始免费试用。',
    'signup.fullName': '姓名',
    'signup.workEmail': '工作邮箱',
    'signup.company': '公司或团队名称',
    'signup.password': '密码',
    'signup.confirmPassword': '确认密码',
    'signup.teamSize': '团队规模',
    'signup.termsText': '我同意服务条款和隐私政策。',
    'signup.submit': '创建账号并开始试用',
    'signup.haveAccount': '已经有账号？',
    'signup.signIn': '去登录',

    'dashboard.backTop': '返回首页',
    'dashboard.badge': '演示登录成功',
    'dashboard.title': '欢迎来到你的工作区',
    'dashboard.subtitle': '这是一个登录后的演示页面，你之后可以替换成自己的真实应用。',
    'dashboard.backToLanding': '返回登陆页'
  }
};

function applyLanguage(lang) {
  const dict = translations[lang] || translations.en;
  htmlElement.setAttribute('lang', lang);
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
}

// Set initial theme
htmlElement.setAttribute('data-bs-theme', savedTheme);
updateThemeIcon(savedTheme);

// Set initial language
applyLanguage(savedLang);

if (languageSwitcher) {
  languageSwitcher.value = savedLang;
  languageSwitcher.addEventListener('change', (e) => {
    const newLang = e.target.value;
    localStorage.setItem('lang', newLang);
    applyLanguage(newLang);
  });
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-bs-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    htmlElement.setAttribute('data-bs-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  if (!themeToggle) return;
  themeToggle.innerHTML = theme === 'light' 
    ? '<i class="bi bi-moon"></i>' 
    : '<i class="bi bi-sun"></i>';
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Fake social sign-in redirects
const googleSignInBtn = document.getElementById('googleSignIn');
const githubSignInBtn = document.getElementById('githubSignIn');

function fakeSocialSignIn() {
  window.location.href = 'dashboard.html';
}

if (googleSignInBtn) {
  googleSignInBtn.addEventListener('click', fakeSocialSignIn);
}

if (githubSignInBtn) {
  githubSignInBtn.addEventListener('click', fakeSocialSignIn);
}

// Fake normal email/password sign-in (Sign in page)
const signInForm = document.getElementById('signInForm');

if (signInForm) {
  signInForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    if (emailInput &&
        passwordInput &&
        emailInput.value.trim() !== '' &&
        passwordInput.value.trim() !== '') {
      window.location.href = 'dashboard.html';
    }
  });
}

// Fake create-account submit (Sign up page)
const signupForm = document.getElementById('signupForm');

if (signupForm) {
  signupForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const fullName = document.getElementById('fullName');
    const workEmail = document.getElementById('workEmail');
    const signupPassword = document.getElementById('signupPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    const terms = document.getElementById('terms');

    if (fullName && workEmail && signupPassword && confirmPassword && terms &&
        fullName.value.trim() !== '' &&
        workEmail.value.trim() !== '' &&
        signupPassword.value.trim() !== '' &&
        confirmPassword.value.trim() !== '' &&
        terms.checked) {
      window.location.href = 'dashboard.html';
    }
  });
}