const STORE_LINKS = {
    ios: "https://apps.apple.com/app/id6757607918",
    mac: "https://apps.apple.com/app/id6757607918",
    chrome: "https://chromewebstore.google.com/detail/passo/foganognoheefgiklkinadlkjkgbikge"
};

document.querySelectorAll("[data-store-link]").forEach((link) => {
    const target = link.getAttribute("data-store-link");
    if (target && STORE_LINKS[target]) {
        link.setAttribute("href", STORE_LINKS[target]);
    }
});

const translations = {
    en: {
        title: "Passo | Local First, Agent Friendly Password Manager",
        description: "Passo is a local-first, agent-friendly password manager for iPhone and Mac with encrypted vaults, biometric unlock, private iCloud sync, passkeys, 2FA authenticator, developer environments, and a secure local CLI.",
        og_title: "Passo | Local First, Agent Friendly Password Manager",
        og_description: "A local-first password manager for iPhone and Mac with encrypted vaults, private iCloud sync, passkeys, 2FA authenticator, developer environments, and a secure local CLI.",
        nav_features: "Features",
        nav_pricing: "Pricing",
        nav_platforms: "Platforms",
        nav_privacy: "Privacy",
        cta_get: "Get Passo",
        menu_label: "Open navigation",
        hero_eyebrow: "<span class=\"pulse-dot\"></span> Local First, Agent Friendly",
        hero_title: "Local first. Agent friendly.<br> <span class=\"text-gradient\">Beautifully secure.</span>",
        hero_text: "Passo keeps your passwords, passkeys, and developer environments encrypted on your device, with private iCloud sync when you choose it—and a secure local CLI for the automations and agents you trust.",
        hero_dl_ios: "Download for iOS",
        hero_dl_mac: "Download for Mac",
        point_local: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"></path></svg> Local Vault",
        point_bio: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg> Face ID / Touch ID",
        point_sync: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17.5 19c2.485 0 4.5-2.015 4.5-4.5S19.985 10 17.5 10c-.394 0-.77.05-1.127.143A6.985 6.985 0 0 0 10 4a7 7 0 0 0-6.91 8A4.5 4.5 0 0 0 4.5 21H17z\"></path></svg> iCloud sync",
        point_env: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"4 17 10 11 4 5\"></polyline><line x1=\"12\" y1=\"19\" x2=\"20\" y2=\"19\"></line></svg> Developer .env",
        mock_all: "<div class=\"mock-icon\"></div> All Items",
        mock_fav: "<div class=\"mock-icon star\"></div> Favorites",
        mock_passkeys: "<div class=\"mock-icon key\"></div> Passkeys",
        mock_cards: "<div class=\"mock-icon card\"></div> Cards",
        mock_identities: "<div class=\"mock-icon identity\"></div> Identities",
        mock_envs: "<div class=\"mock-icon env\"></div> Environments",
        mock_notes: "<div class=\"mock-icon note\"></div> Notes",
        mock_search: "<svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"11\" cy=\"11\" r=\"8\"></circle><path d=\"m21 21-4.35-4.35\"></path></svg> Search passwords & secrets...",
        mock_unlocked: "Unlocked",
        badge_passkey: "Passkey",
        badge_password: "Password",
        badge_card: "Card",
        badge_env: "Environment",
        badge_totp: "2FA Code",
        badge_identity: "Identity",
        phone_fav: "Favorites",
        phone_search: "<svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"11\" cy=\"11\" r=\"8\"></circle><path d=\"m21 21-4.35-4.35\"></path></svg> Search...",
        tab_passwords: "Vault",
        tab_fav: "Favorites",
        tab_settings: "Settings",
        feat_eyebrow: "Core features",
        feat_title: "Everything important,<br>without the noise.",
        feat1_title: "Secure by default",
        feat1_desc: "Encrypted local vaults and seamless biometric unlock with Face ID and Touch ID right out of the box.",
        feat2_title: "Moves with you",
        feat2_desc: "End-to-end encrypted iCloud sync keeps your credentials updated across all Apple devices.",
        feat3_title: "Developer Environments",
        feat3_desc: "Securely store API keys and .env variables in your vault, and use them in local projects without leaving plaintext secrets on disk.",
        feat4_title: "Built-in 2FA Authenticator",
        feat4_desc: "Generate time-based one-time codes (TOTP) from QR codes with automatic autofill in Safari and Chrome.",
        feat5_title: "Browser-ready",
        feat5_desc: "Lightning-fast autofill for Safari and Chrome with native password generator and smart save popovers.",
        feat6_title: "Developer CLI & Agent Skills",
        feat6_desc: "Inject secrets into commands, render templates, and empower AI agents with our fast, secure macOS CLI tool.",
        feat7_title: "Easy to switch",
        feat7_desc: "Import instantly from 1Password, Bitwarden, Apple Passwords, Elpass, or a previous Passo export.",
        feat8_title: "Version History & Rollback",
        feat8_desc: "Track up to 100 historical snapshots per item with visual field diffs and one-click restoration.",
        trust_eyebrow: "Built for trust",
        trust_title: "Your secrets stay yours.",
        trust_text: "Passo is designed to minimize who can see your password manager data—whether you keep it on one device or choose to sync.",
        trust_link: "Read our privacy approach",
        trust1_title: "Encrypted on-device",
        trust1_desc: "Your passwords, passkeys, notes, and .env secrets are encrypted locally before they are stored.",
        trust2_title: "Private iCloud sync",
        trust2_desc: "When enabled, encrypted data syncs through your private iCloud account with end-to-end encryption.",
        trust3_title: "Local automation & agents",
        trust3_desc: "Passo's secure local CLI lets trusted developer tools and AI agents access secrets safely when you authorize them, without saving plaintext files.",
        pricing_eyebrow: "Pricing",
        pricing_title: "Simple pricing, no surprises.",
        pricing_subtitle: "Everything you need is free to start. Upgrade to Passo Pro for unlimited items and cross-device iCloud sync.",
        pricing_annual: "Annual",
        pricing_monthly: "Monthly",
        plan_free_name: "Free",
        plan_free_period: "Forever",
        plan_free_desc: "Full-featured local vault with biometric unlock. No subscription needed.",
        feat_limit: "Up to 50 items (passwords, passkeys, IDs, cards & envs)",
        feat_biometric: "Face ID & Touch ID unlock",
        feat_import: "Import from 1Password, Bitwarden & more",
        feat_autofill: "Safari & Chrome autofill with 2FA",
        feat_cli_free: "Developer CLI & Environments",
        feat_sync_lock: "iCloud sync & unlimited items (Pro)",
        plan_free_cta: "Download Free",
        plan_premium_name: "Passo Pro",
        plan_badge_best: "Best value",
        plan_premium_desc: "Everything in Free, plus unlimited vault items and seamless iCloud sync across all your Apple devices.",
        feat_all_free: "Everything in Free",
        feat_unlimited_items: "Unlimited vault items",
        feat_sync: "iCloud sync, end-to-end encrypted",
        feat_multidevice: "iPhone, iPad & Mac, always in sync",
        plan_premium_cta: "Start 1-Month Free Trial",
        pricing_footnote: "Subscriptions managed by Apple. Cancel anytime in App Store.",
        plan_premium_period_annual: "/year",
        plan_premium_period_monthly: "/month",
        price_note_annual: "≈ $0.83/mo · 1-Month Free Trial",
        price_note_monthly: "$0.99/mo · 1-Month Free Trial",
        cta_eyebrow: "Get Passo",
        cta_title: "Clean, native password management for iPhone and Mac.",
        cta_dl_ios: "Download for iPhone",
        cta_dl_mac: "Download for Mac",
        cta_dl_chrome: "Add Chrome Extension",
        chip_ios: "iOS &amp; iPadOS (Split View)",
        chip_mac: "macOS Native",
        chip_browser_extensions: "Safari &amp; Chrome Extensions",
        chip_passkeys: "Passkeys &amp; 2FA",
        chip_history: "Version History",
        chip_env: "Developer Environments",
        chip_cli: "Developer CLI &amp; Agent Skills",
        footer_privacy: "Privacy Policy",
        footer_terms: "Terms of Service",
        footer_support: "Support"
    },
    zh: {
        title: "Passo | 本地优先、智能体友好的密码与环境变量管理器",
        description: "Passo 是一款面向 iPhone 和 Mac 的本地优先、智能体友好的密码与开发环境管理器，提供加密密码库、生物识别解锁、私有 iCloud 同步、通行密钥、双重认证 (2FA)、开发环境变量与安全本地 CLI。",
        og_title: "Passo | 本地优先、智能体友好的密码与环境变量管理器",
        og_description: "本地优先的 iPhone 和 Mac 密码管理器，提供加密密码库、私有 iCloud 同步、通行密钥、双重认证 (2FA)、开发环境变量与安全本地 CLI。",
        nav_features: "功能",
        nav_pricing: "价格",
        nav_platforms: "平台",
        nav_privacy: "隐私",
        cta_get: "获取 Passo",
        menu_label: "打开导航",
        hero_eyebrow: "<span class=\"pulse-dot\"></span> 本地优先，智能体友好",
        hero_title: "本地优先，智能体友好。<br> <span class=\"text-gradient\">优美，且绝对安全。</span>",
        hero_text: "Passo 将你的密码库与开发环境变量加密保存在设备上；由你决定是否启用私有 iCloud 同步，并通过安全的本地 CLI 服务于你信任的自动化与智能体。",
        hero_dl_ios: "下载 iOS 版",
        hero_dl_mac: "下载 Mac 版",
        point_local: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"></path></svg> 本地密码库",
        point_bio: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg> Face ID / Touch ID",
        point_sync: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17.5 19c2.485 0 4.5-2.015 4.5-4.5S19.985 10 17.5 10c-.394 0-.77.05-1.127.143A6.985 6.985 0 0 0 10 4a7 7 0 0 0-6.91 8A4.5 4.5 0 0 0 4.5 21H17z\"></path></svg> iCloud 同步",
        point_env: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"4 17 10 11 4 5\"></polyline><line x1=\"12\" y1=\"19\" x2=\"20\" y2=\"19\"></line></svg> 开发环境变量",
        mock_all: "<div class=\"mock-icon\"></div> 所有项目",
        mock_fav: "<div class=\"mock-icon star\"></div> 个人收藏",
        mock_passkeys: "<div class=\"mock-icon key\"></div> 通行密钥",
        mock_cards: "<div class=\"mock-icon card\"></div> 银行卡",
        mock_identities: "<div class=\"mock-icon identity\"></div> 身份信息",
        mock_envs: "<div class=\"mock-icon env\"></div> 环境变量",
        mock_notes: "<div class=\"mock-icon note\"></div> 安全笔记",
        mock_search: "<svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"11\" cy=\"11\" r=\"8\"></circle><path d=\"m21 21-4.35-4.35\"></path></svg> 搜索密码与机密...",
        mock_unlocked: "已解锁",
        badge_passkey: "通行密钥",
        badge_password: "密码",
        badge_card: "银行卡",
        badge_env: "环境变量",
        badge_totp: "动态验证码",
        badge_identity: "身份信息",
        phone_fav: "个人收藏",
        phone_search: "<svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"11\" cy=\"11\" r=\"8\"></circle><path d=\"m21 21-4.35-4.35\"></path></svg> 搜索...",
        tab_passwords: "密码库",
        tab_fav: "个人收藏",
        tab_settings: "设置",
        feat_eyebrow: "核心功能",
        feat_title: "恰到好处的强大，<br>剔除所有繁杂。",
        feat1_title: "生来安全",
        feat1_desc: "开箱即用：本地加密密码库，无缝支持 Face ID 与 Touch ID 生物识别解锁。",
        feat2_title: "如影随形",
        feat2_desc: "通过端到端加密的 iCloud 同步功能，让你的凭证在所有 Apple 设备间实时更新。",
        feat3_title: "开发环境与密钥管理",
        feat3_desc: "在加密密码库中安全管理 API 密钥与 .env 环境变量，让本地项目随时调用，无需在磁盘中保留明文。",
        feat4_title: "内置双重认证 (2FA)",
        feat4_desc: "支持扫描二维码快速生成基于时间的动态验证码 (TOTP)，并在 Safari 和 Chrome 中极速自动填充。",
        feat5_title: "完美支持浏览器",
        feat5_desc: "提供原生 iOS 与 macOS 扩展支持，在 Safari 和 Chrome 中体验极速自动填充、密码生成与智能保存。",
        feat6_title: "开发者 CLI & Agent 协同",
        feat6_desc: "通过快速安全的 macOS pso 命令行工具，在终端执行命令时注入密钥、渲染模板，并无缝协同 AI 智能体。",
        feat7_title: "轻松迁移",
        feat7_desc: "支持从 1Password、Bitwarden、Apple 密码、Elpass 一键导入，也能恢复之前的 Passo 备份。",
        feat8_title: "版本历史与回滚",
        feat8_desc: "单项支持多达 100 次历史快照，清晰对比各字段变更差异，随时一键恢复旧版内容。",
        trust_eyebrow: "以信任为本",
        trust_title: "你的秘密，始终属于你。",
        trust_text: "无论仅在一台设备上使用，还是选择同步，Passo 都旨在尽可能减少能看到你密码管理数据的人与服务。",
        trust_link: "了解我们的隐私方式",
        trust1_title: "设备本地加密",
        trust1_desc: "密码、通行密钥、安全笔记与开发环境变量均会先在本地加密，再被储存。",
        trust2_title: "私有 iCloud 同步",
        trust2_desc: "启用后，加密数据会通过你私有的 iCloud 账户同步，采用端到端加密保护。",
        trust3_title: "本地自动化与智能体",
        trust3_desc: "Passo 安全的本地命令行工具让受信任的开发环境与智能体安全使用密钥，避免将敏感明文保存在磁盘中。",
        pricing_eyebrow: "收费方案",
        pricing_title: "价格透明，无隐形消费。",
        pricing_subtitle: "免费功能满足日常所需。升级 Passo Pro 开启无限存储与多设备 iCloud 无缝同步。",
        pricing_annual: "按年",
        pricing_monthly: "按月",
        plan_free_name: "免费版",
        plan_free_period: "永久免费",
        plan_free_desc: "功能完备的本地密码库与生物识别解锁，无需订阅。",
        feat_limit: "最多存储 50 个项目（密码、通行密钥、证件、卡片与环境）",
        feat_biometric: "支持 Face ID 与 Touch ID 解锁",
        feat_import: "支持从 1Password、Bitwarden 等导入",
        feat_autofill: "Safari 和 Chrome 浏览器自动填充与 2FA",
        feat_cli_free: "开发者命令行 (CLI) 与环境变量",
        feat_sync_lock: "iCloud 多设备同步与无限存储 (Pro)",
        plan_free_cta: "免费下载",
        plan_premium_name: "Passo Pro 专业版",
        plan_badge_best: "最划算",
        plan_premium_desc: "包含免费版所有功能，外加无限项目存储与跨设备 iCloud 自动同步。",
        feat_all_free: "包含免费版所有功能",
        feat_unlimited_items: "无限制的项目存储数量",
        feat_sync: "端到端加密的 iCloud 同步",
        feat_multidevice: "iPhone、iPad 与 Mac 实时同步",
        plan_premium_cta: "开始 1 个月免费试用",
        pricing_footnote: "订阅服务由 Apple 管理。可随时在 App Store 中取消。",
        plan_premium_period_annual: "/年",
        plan_premium_period_monthly: "/月",
        price_note_annual: "≈ $0.83/月 · 包含 1 个月免费试用",
        price_note_monthly: "$0.99/月 · 包含 1 个月免费试用",
        cta_eyebrow: "获取 Passo",
        cta_title: "纯粹、原生的 iPhone 和 Mac 密码与密钥管理体验。",
        cta_dl_ios: "下载 iPhone 版",
        cta_dl_mac: "下载 Mac 版",
        cta_dl_chrome: "安装 Chrome 扩展",
        chip_ios: "iOS &amp; iPadOS (分屏双栏)",
        chip_mac: "macOS 原生",
        chip_browser_extensions: "Safari 与 Chrome 扩展",
        chip_passkeys: "通行密钥 &amp; 2FA",
        chip_history: "版本历史与回滚",
        chip_env: "开发环境变量",
        chip_cli: "开发者 CLI &amp; Agent 协同",
        footer_privacy: "隐私政策",
        footer_terms: "服务条款",
        footer_support: "支持"
    },
    "zh-Hant": {
        title: "Passo | 本地優先、智慧代理友善的密碼與環境變數管理器",
        description: "Passo 是一款面向 iPhone 和 Mac 的本地優先、智慧代理友善的密碼與開發環境管理器，提供加密保管庫、生物辨識解鎖、私有 iCloud 同步、通行密鑰、雙重認證 (2FA)、開發環境變數與安全本地 CLI。",
        og_title: "Passo | 本地優先、智慧代理友善的密碼與環境變數管理器",
        og_description: "本地優先的 iPhone 和 Mac 密碼管理器，提供加密保管庫、私有 iCloud 同步、通行密鑰、雙重認證 (2FA)、開發環境變數與安全本地 CLI。",
        nav_features: "功能",
        nav_pricing: "價格",
        nav_platforms: "平台",
        nav_privacy: "隱私",
        cta_get: "取得 Passo",
        menu_label: "開啟導覽",
        hero_eyebrow: "<span class=\"pulse-dot\"></span> 本地優先，智慧代理友善",
        hero_title: "本地優先，智慧代理友善。<br> <span class=\"text-gradient\">優美，且絕對安全。</span>",
        hero_text: "Passo 將你的密碼庫與開發環境變數加密保存在裝置上；由你決定是否啟用私有 iCloud 同步，並透過安全的本地 CLI 服務於你信任的自動化與智慧代理。",
        hero_dl_ios: "下載 iOS 版",
        hero_dl_mac: "下載 Mac 版",
        point_local: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"></path></svg> 本地保管庫",
        point_bio: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg> Face ID / Touch ID",
        point_sync: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17.5 19c2.485 0 4.5-2.015 4.5-4.5S19.985 10 17.5 10c-.394 0-.77.05-1.127.143A6.985 6.985 0 0 0 10 4a7 7 0 0 0-6.91 8A4.5 4.5 0 0 0 4.5 21H17z\"></path></svg> iCloud 同步",
        point_env: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"4 17 10 11 4 5\"></polyline><line x1=\"12\" y1=\"19\" x2=\"20\" y2=\"19\"></line></svg> 開發環境變數",
        mock_all: "<div class=\"mock-icon\"></div> 所有項目",
        mock_fav: "<div class=\"mock-icon star\"></div> 個人收藏",
        mock_passkeys: "<div class=\"mock-icon key\"></div> 通行密鑰",
        mock_cards: "<div class=\"mock-icon card\"></div> 信用卡",
        mock_identities: "<div class=\"mock-icon identity\"></div> 身分證件",
        mock_envs: "<div class=\"mock-icon env\"></div> 開發環境",
        mock_notes: "<div class=\"mock-icon note\"></div> 安全備忘錄",
        mock_search: "<svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"11\" cy=\"11\" r=\"8\"></circle><path d=\"m21 21-4.35-4.35\"></path></svg> 搜尋密碼與金鑰...",
        mock_unlocked: "已解鎖",
        badge_passkey: "通行密鑰",
        badge_password: "密碼",
        badge_card: "信用卡",
        badge_env: "環境變數",
        badge_totp: "動態驗證碼",
        badge_identity: "身分證件",
        phone_fav: "我的最愛",
        phone_search: "<svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"11\" cy=\"11\" r=\"8\"></circle><path d=\"m21 21-4.35-4.35\"></path></svg> 搜尋...",
        tab_passwords: "保管庫",
        tab_fav: "我的最愛",
        tab_settings: "設定",
        feat_eyebrow: "核心功能",
        feat_title: "恰到好處的強大，<br>剔除所有繁雜。",
        feat1_title: "生來安全",
        feat1_desc: "開箱即用：本地加密保管庫，無縫支援 Face ID 與 Touch ID 生物辨識解鎖。",
        feat2_title: "如影隨形",
        feat2_desc: "透過端到端加密的 iCloud 同步功能，讓你的憑證在所有 Apple 裝置間即時更新。",
        feat3_title: "開發環境與金鑰管理",
        feat3_desc: "在加密密碼庫中安全管理 API 金鑰與 .env 環境變數，讓本地專案隨時調用，無需在磁碟中保留明文。",
        feat4_title: "內建雙重認證 (2FA)",
        feat4_desc: "支援掃描 QR Code 快速產生基於時間的動態驗證碼 (TOTP)，並在 Safari 和 Chrome 中極速自動填入。",
        feat5_title: "完美支援瀏覽器",
        feat5_desc: "提供原生 iOS 與 macOS 擴充功能支援，在 Safari 和 Chrome 中體驗極速自動填入、密碼產生與智慧儲存。",
        feat6_title: "開發者 CLI & Agent 協同",
        feat6_desc: "透過快速安全的 macOS pso 命令列工具，在終端機執行指令時注入金鑰、渲染範本，並無縫協同 AI 代理。",
        feat7_title: "輕鬆遷移",
        feat7_desc: "支援從 1Password、Bitwarden、Apple 密碼、Elpass 一鍵匯入，也能恢復先前的 Passo 備份。",
        feat8_title: "版本歷史與還原",
        feat8_desc: "單一項目支援多達 100 次歷史快照，清晰比對各欄位變更差異，隨時一鍵還原舊版內容。",
        trust_eyebrow: "以信任為本",
        trust_title: "你的秘密，始終屬於你。",
        trust_text: "無論僅在一台裝置上使用，還是選擇同步，Passo 都旨在盡可能減少能看到你密碼管理數據的人與服務。",
        trust_link: "瞭解我們的隱私政策",
        trust1_title: "裝置本地加密",
        trust1_desc: "密碼、通行密鑰、安全備忘錄與開發環境變數皆會先在本地加密，再行儲存。",
        trust2_title: "私有 iCloud 同步",
        trust2_desc: "啟用後，加密資料會透過你私有的 iCloud 帳號同步，採用端到端加密保護。",
        trust3_title: "本地自動化與代理",
        trust3_desc: "Passo 安全的本地命令列工具讓受信任的開發環境與代理安全使用金鑰，避免將敏感明文保存在磁碟中。",
        pricing_eyebrow: "收費方案",
        pricing_title: "價格透明，無隱藏費用。",
        pricing_subtitle: "免費功能滿足日常所需。升級 Passo Pro 開啟無限儲存與多裝置 iCloud 無縫同步。",
        pricing_annual: "按年",
        pricing_monthly: "按月",
        plan_free_name: "免費版",
        plan_free_period: "永久免費",
        plan_free_desc: "功能完備的本地保管庫與生物辨識解鎖，無需訂閱。",
        feat_limit: "最多儲存 50 個項目（密碼、通行密鑰、證件、卡片與環境）",
        feat_biometric: "支援 Face ID 與 Touch ID 解鎖",
        feat_import: "支援從 1Password、Bitwarden 等匯入",
        feat_autofill: "Safari 和 Chrome 瀏覽器自動填入與 2FA",
        feat_cli_free: "開發者命令列 (CLI) 與環境變數",
        feat_sync_lock: "iCloud 多裝置同步與無限儲存 (Pro)",
        plan_free_cta: "免費下載",
        plan_premium_name: "Passo Pro 專業版",
        plan_badge_best: "最超值",
        plan_premium_desc: "包含免費版所有功能，外加無限項目儲存與跨裝置 iCloud 自動同步。",
        feat_all_free: "包含免費版所有功能",
        feat_unlimited_items: "無限制的項目儲存數量",
        feat_sync: "端到端加密的 iCloud 同步",
        feat_multidevice: "iPhone、iPad 與 Mac 即時同步",
        plan_premium_cta: "開始 1 個月免費試用",
        pricing_footnote: "訂閱服務由 Apple 管理。可隨時在 App Store 中取消。",
        plan_premium_period_annual: "/年",
        plan_premium_period_monthly: "/月",
        price_note_annual: "≈ $0.83/月 · 包含 1 個月免費試用",
        price_note_monthly: "$0.99/月 · 包含 1 個月免費試用",
        cta_eyebrow: "取得 Passo",
        cta_title: "純粹、原生的 iPhone 和 Mac 密碼與金鑰管理體驗。",
        cta_dl_ios: "下載 iPhone 版",
        cta_dl_mac: "下載 Mac 版",
        cta_dl_chrome: "安裝 Chrome 擴充功能",
        chip_ios: "iOS &amp; iPadOS (分屏雙欄)",
        chip_mac: "macOS 原生",
        chip_browser_extensions: "Safari 與 Chrome 擴充功能",
        chip_passkeys: "通行密鑰 &amp; 2FA",
        chip_history: "版本歷史與還原",
        chip_env: "開發環境變數",
        chip_cli: "開發者 CLI &amp; Agent 協同",
        footer_privacy: "隱私政策",
        footer_terms: "服務條款",
        footer_support: "技術支援"
    },
    ja: {
        title: "Passo | ローカルファースト、エージェントフレンドリーなパスワードマネージャー",
        description: "Passoは、iPhoneとMacのためのローカルファーストでエージェントフレンドリーなパスワード・環境変数マネージャーです。暗号化された保管庫、生体認証、プライベートなiCloud同期、パスキー、2要素認証(2FA)、開発環境(.env)、安全なローカルCLIを提供します。",
        og_title: "Passo | ローカルファースト、エージェントフレンドリーなパスワードマネージャー",
        og_description: "暗号化された保管庫、プライベートなiCloud同期、パスキー、2要素認証(2FA)、開発環境(.env)、安全なローカルCLIを備えたパスワードマネージャー。",
        nav_features: "機能",
        nav_pricing: "料金",
        nav_platforms: "プラットフォーム",
        nav_privacy: "プライバシー",
        cta_get: "Passoを入手",
        menu_label: "ナビゲーションを開く",
        hero_eyebrow: "<span class=\"pulse-dot\"></span> ローカルファースト、エージェントフレンドリー",
        hero_title: "ローカルファースト。エージェントフレンドリー。<br> <span class=\"text-gradient\">美しく、そして安全に。</span>",
        hero_text: "Passoはパスワードや開発環境変数をデバイス上で暗号化。必要なときだけプライベートなiCloud同期を選択でき、信頼する自動化やエージェントには安全なローカルCLIを利用できます。",
        hero_dl_ios: "iOS版をダウンロード",
        hero_dl_mac: "Mac版をダウンロード",
        point_local: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"></path></svg> ローカル保管庫",
        point_bio: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg> Face ID / Touch ID",
        point_sync: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17.5 19c2.485 0 4.5-2.015 4.5-4.5S19.985 10 17.5 10c-.394 0-.77.05-1.127.143A6.985 6.985 0 0 0 10 4a7 7 0 0 0-6.91 8A4.5 4.5 0 0 0 4.5 21H17z\"></path></svg> iCloud 同期",
        point_env: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"4 17 10 11 4 5\"></polyline><line x1=\"12\" y1=\"19\" x2=\"20\" y2=\"19\"></line></svg> 開発環境 (.env)",
        mock_all: "<div class=\"mock-icon\"></div> すべての項目",
        mock_fav: "<div class=\"mock-icon star\"></div> お気に入り",
        mock_passkeys: "<div class=\"mock-icon key\"></div> パスキー",
        mock_cards: "<div class=\"mock-icon card\"></div> カード",
        mock_identities: "<div class=\"mock-icon identity\"></div> 身分証明書",
        mock_envs: "<div class=\"mock-icon env\"></div> 開発環境",
        mock_notes: "<div class=\"mock-icon note\"></div> 安全なメモ",
        mock_search: "<svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"11\" cy=\"11\" r=\"8\"></circle><path d=\"m21 21-4.35-4.35\"></path></svg> パスワードとシークレットを検索...",
        mock_unlocked: "ロック解除済み",
        badge_passkey: "パスキー",
        badge_password: "パスワード",
        badge_card: "カード",
        badge_env: "環境変数",
        badge_totp: "2要素認証",
        badge_identity: "身分証",
        phone_fav: "お気に入り",
        phone_search: "<svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"11\" cy=\"11\" r=\"8\"></circle><path d=\"m21 21-4.35-4.35\"></path></svg> 検索...",
        tab_passwords: "保管庫",
        tab_fav: "お気に入り",
        tab_settings: "設定",
        feat_eyebrow: "コア機能",
        feat_title: "洗練されたシンプルさの中に、<br>必要なすべてを。",
        feat1_title: "妥協のないセキュリティ",
        feat1_desc: "暗号化されたローカル保管庫と、Face ID / Touch ID 生体認証を標準サポート。",
        feat2_title: "いつでも、どこでも",
        feat2_desc: "エンドツーエンドで暗号化されたiCloud同期により、すべてのAppleデバイス間で認証情報を常に最新に保ちます。",
        feat3_title: "開発環境・APIキー管理",
        feat3_desc: "APIキーや.env環境変数を暗号化保管庫で安全に管理。平文をディスクに残すことなく、ローカルプロジェクトで安全に利用できます。",
        feat4_title: "2要素認証 (2FA) 内蔵",
        feat4_desc: "QRコードからワンタイムコード(TOTP)を自動生成。SafariやChromeでスムーズに自動入力。",
        feat5_title: "ブラウザにも完璧に統合",
        feat5_desc: "ネイティブ拡張機能により、SafariやChromeで超高速自動入力、パスワード生成、保存ポップオーバーを提供。",
        feat6_title: "開発者向け CLI & Agent 連携",
        feat6_desc: "高速で安全な macOS 用 pso CLI ツールにより、コマンド実行時の秘密情報注入やテンプレート展開を可能にし、AIエージェントとも連携できます。",
        feat7_title: "スムーズな移行",
        feat7_desc: "1Password、Bitwarden、Appleパスワード、Elpassからワンクリックでインポート。以前のPassoエクスポートからも復元できます。",
        feat8_title: "変更履歴とロールバック",
        feat8_desc: "アイテムごとに最大100件の履歴スナップショットを保持。差分を視覚的に比較し、ワンタップで過去の状態に復元できます。",
        trust_eyebrow: "信頼のための設計",
        trust_title: "あなたの秘密は、あなたのもの。",
        trust_text: "1台のデバイスだけで使う場合も、同期を選ぶ場合も、Passoはパスワード管理データを見られる相手を最小限にするよう設計されています。",
        trust_link: "プライバシーへの取り組みを読む",
        trust1_title: "デバイス上で暗号化",
        trust1_desc: "パスワード、パスキー、メモ、環境変数データは保存前にすべてローカルで暗号化されます。",
        trust2_title: "プライベートなiCloud同期",
        trust2_desc: "有効にすると、暗号化されたデータがプライベートなiCloudアカウントを通じてエンドツーエンド暗号化で同期されます。",
        trust3_title: "ローカル自動化とエージェント",
        trust3_desc: "Passoの安全なローカルCLIにより、信頼できる開発ツールやAIエージェントがディスクに平文を残さず安全にシークレットを扱えます。",
        pricing_eyebrow: "料金プラン",
        pricing_title: "シンプルな料金、安心の体験。",
        pricing_subtitle: "基本機能は永久に無料。Passo Proにアップグレードして無制限保存とiCloud同期を解放。",
        pricing_annual: "年額",
        pricing_monthly: "月額",
        plan_free_name: "無料版",
        plan_free_period: "永久無料",
        plan_free_desc: "生体認証に対応した高機能なローカル保管庫。サブスクは不要です。",
        feat_limit: "最大50項目まで保存可能（パスワード、パスキー、身分証、カード、環境変数）",
        feat_biometric: "Face ID と Touch ID による生体認証",
        feat_import: "1Password、Bitwardenなどからのインポート",
        feat_autofill: "Safari と Chrome での自動入力と2FA",
        feat_cli_free: "開発者向け CLI ツールと環境変数",
        feat_sync_lock: "iCloud 同期と無制限保存 (Pro専用)",
        plan_free_cta: "無料でダウンロード",
        plan_premium_name: "Passo Pro",
        plan_badge_best: "お得",
        plan_premium_desc: "無料版の全機能に加え、無制限のアイテム保存と全Appleデバイス間でのiCloud同期が可能に。",
        feat_all_free: "無料版の全機能を含みます",
        feat_unlimited_items: "無制限のアイテム保存",
        feat_sync: "エンドツーエンドで暗号化されたiCloud同期",
        feat_multidevice: "iPhone、iPad、Macで常に最新の同期",
        plan_premium_cta: "1ヶ月無料トライアルを開始",
        pricing_footnote: "サブスクリプションはAppleによって管理されます。いつでも設定からキャンセル可能です。",
        plan_premium_period_annual: "/年",
        plan_premium_period_monthly: "/月",
        price_note_annual: "約 $0.83/月 · 1ヶ月無料トライアル",
        price_note_monthly: "$0.99/月 · 1ヶ月無料トライアル",
        cta_eyebrow: "Passoを入手",
        cta_title: "iPhoneとMacのための、洗練されたネイティブなパスワード・秘密情報管理体験。",
        cta_dl_ios: "iPhone版をダウンロード",
        cta_dl_mac: "Mac版をダウンロード",
        cta_dl_chrome: "Chrome 拡張機能を追加",
        chip_ios: "iOS &amp; iPadOS (Split View)",
        chip_mac: "macOS ネイティブ",
        chip_browser_extensions: "Safari と Chrome 拡張機能",
        chip_passkeys: "パスキー &amp; 2FA",
        chip_history: "バージョン履歴",
        chip_env: "開発環境 (.env)",
        chip_cli: "開発者向け CLI &amp; Agent Skills",
        footer_privacy: "プライバシーポリシー",
        footer_terms: "利用規約",
        footer_support: "サポート"
    },
    es: {
        title: "Passo | Gestor de contraseñas local y amigable con agentes",
        description: "Passo es un gestor de contraseñas local y optimizado para agentes para iPhone y Mac con bóvedas cifradas, desbloqueo biométrico, sincronización privada con iCloud, passkeys, 2FA, entornos de desarrollo y una CLI local segura.",
        og_title: "Passo | Gestor de contraseñas local y amigable con agentes",
        og_description: "Un gestor de contraseñas local para iPhone y Mac con bóvedas cifradas, sincronización privada con iCloud, passkeys, 2FA, entornos de desarrollo y una CLI local segura.",
        nav_features: "Funciones",
        nav_pricing: "Precios",
        nav_platforms: "Plataformas",
        nav_privacy: "Privacidad",
        cta_get: "Obtener Passo",
        menu_label: "Abrir navegación",
        hero_eyebrow: "<span class=\"pulse-dot\"></span> Local y amigable con agentes",
        hero_title: "Local primero. Amigable con agentes.<br> <span class=\"text-gradient\">Seguridad elegante.</span>",
        hero_text: "Passo mantiene tus contraseñas, passkeys y entornos de desarrollo cifrados en tu dispositivo, con sincronización privada de iCloud cuando elijas, y una CLI local segura para las automatizaciones y agentes en los que confías.",
        hero_dl_ios: "Descargar para iOS",
        hero_dl_mac: "Descargar para Mac",
        point_local: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"></path></svg> Bóveda local",
        point_bio: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg> Face ID / Touch ID",
        point_sync: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17.5 19c2.485 0 4.5-2.015 4.5-4.5S19.985 10 17.5 10c-.394 0-.77.05-1.127.143A6.985 6.985 0 0 0 10 4a7 7 0 0 0-6.91 8A4.5 4.5 0 0 0 4.5 21H17z\"></path></svg> Sincronización iCloud",
        point_env: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"4 17 10 11 4 5\"></polyline><line x1=\"12\" y1=\"19\" x2=\"20\" y2=\"19\"></line></svg> Entornos .env",
        mock_all: "<div class=\"mock-icon\"></div> Todos los elementos",
        mock_fav: "<div class=\"mock-icon star\"></div> Favoritos",
        mock_passkeys: "<div class=\"mock-icon key\"></div> Passkeys",
        mock_cards: "<div class=\"mock-icon card\"></div> Tarjetas",
        mock_identities: "<div class=\"mock-icon identity\"></div> Identidades",
        mock_envs: "<div class=\"mock-icon env\"></div> Entornos",
        mock_notes: "<div class=\"mock-icon note\"></div> Notas",
        mock_search: "<svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"11\" cy=\"11\" r=\"8\"></circle><path d=\"m21 21-4.35-4.35\"></path></svg> Buscar contraseñas y secretos...",
        mock_unlocked: "Desbloqueado",
        badge_passkey: "Passkey",
        badge_password: "Password",
        badge_card: "Tarjeta",
        badge_env: "Entorno",
        badge_totp: "Código 2FA",
        badge_identity: "Identidad",
        phone_fav: "Favoritos",
        phone_search: "<svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"11\" cy=\"11\" r=\"8\"></circle><path d=\"m21 21-4.35-4.35\"></path></svg> Buscar...",
        tab_passwords: "Bóveda",
        tab_fav: "Favoritos",
        tab_settings: "Ajustes",
        feat_eyebrow: "Funciones principales",
        feat_title: "Todo lo importante,<br>sin complicaciones.",
        feat1_title: "Seguro por defecto",
        feat1_desc: "Bóvedas locales cifradas y desbloqueo biométrico fluido con Face ID y Touch ID desde el primer momento.",
        feat2_title: "Va contigo",
        feat2_desc: "Sincronización con iCloud cifrada de extremo a extremo para mantener tus credenciales al día en todos tus dispositivos Apple.",
        feat3_title: "Entornos de desarrollo",
        feat3_desc: "Almacena claves API y variables .env en tu bóveda para usarlas en proyectos locales sin dejar secretos en texto plano en el disco.",
        feat4_title: "Autenticador 2FA integrado",
        feat4_desc: "Genera códigos de un solo uso (TOTP) desde códigos QR con autorrelleno automático en Safari y Chrome.",
        feat5_title: "Integrado en navegadores",
        feat5_desc: "Autorrelleno ultrarrápido en Safari y Chrome con generador nativo de contraseñas y guardado inteligente.",
        feat6_title: "CLI para desarrolladores &amp; Agent Skills",
        feat6_desc: "Inyecta secretos en comandos, procesa plantillas y potencia agentes de IA con nuestra rápida y segura herramienta CLI para macOS.",
        feat7_title: "Migración sencilla",
        feat7_desc: "Importa al instante desde 1Password, Bitwarden, Contraseñas de Apple, Elpass o copias de seguridad de Passo.",
        feat8_title: "Historial de versiones",
        feat8_desc: "Guarda hasta 100 versiones por elemento con comparación visual de cambios y restauración en un toque.",
        trust_eyebrow: "Diseñado para la confianza",
        trust_title: "Tus secretos siguen siendo tuyos.",
        trust_text: "Passo está diseñado para minimizar quién puede ver tus datos, tanto si los guardas en un solo dispositivo como si sincronizas.",
        trust_link: "Conoce nuestro enfoque de privacidad",
        trust1_title: "Cifrado en el dispositivo",
        trust1_desc: "Tus contraseñas, passkeys, notas y secretos .env se cifran localmente antes de guardarse.",
        trust2_title: "iCloud privado y seguro",
        trust2_desc: "Al activarse, los datos cifrados se sincronizan a través de tu cuenta privada de iCloud con cifrado de extremo a extremo.",
        trust3_title: "Automatización local y agentes",
        trust3_desc: "La CLI local de Passo permite que tus herramientas y agentes de confianza accedan a secretos de forma segura con tu autorización.",
        pricing_eyebrow: "Precios",
        pricing_title: "Precios transparentes y sin sorpresas.",
        pricing_subtitle: "Todo lo esencial es gratis para empezar. Actualiza a Passo Pro para elementos ilimitados y sincronización en todos tus dispositivos.",
        pricing_annual: "Anual",
        pricing_monthly: "Mensual",
        plan_free_name: "Gratis",
        plan_free_period: "Para siempre",
        plan_free_desc: "Bóveda local completa con desbloqueo biométrico. Sin necesidad de suscripción.",
        feat_limit: "Hasta 50 elementos (contraseñas, passkeys, IDs, tarjetas y entornos)",
        feat_biometric: "Desbloqueo con Face ID y Touch ID",
        feat_import: "Importación desde 1Password, Bitwarden y más",
        feat_autofill: "Autorrelleno en Safari y Chrome con 2FA",
        feat_cli_free: "CLI para desarrolladores y entornos",
        feat_sync_lock: "Sincronización iCloud y elementos ilimitados (Pro)",
        plan_free_cta: "Descargar gratis",
        plan_premium_name: "Passo Pro",
        plan_badge_best: "Mejor valor",
        plan_premium_desc: "Todo lo de la versión gratuita, además de elementos ilimitados y sincronización fluida con iCloud en todos tus dispositivos Apple.",
        feat_all_free: "Todo lo incluido en Gratis",
        feat_unlimited_items: "Elementos ilimitados en la bóveda",
        feat_sync: "Sincronización iCloud cifrada de extremo a extremo",
        feat_multidevice: "iPhone, iPad y Mac siempre sincronizados",
        plan_premium_cta: "Comenzar prueba gratis de 1 mes",
        pricing_footnote: "Suscripciones gestionadas por Apple. Cancela en cualquier momento en el App Store.",
        plan_premium_period_annual: "/año",
        plan_premium_period_monthly: "/mes",
        price_note_annual: "≈ $0.83/mes · 1 mes de prueba gratis",
        price_note_monthly: "$0.99/mes · 1 mes de prueba gratis",
        cta_eyebrow: "Obtén Passo",
        cta_title: "Gestión de contraseñas limpia y nativa para iPhone y Mac.",
        cta_dl_ios: "Descargar para iPhone",
        cta_dl_mac: "Descargar para Mac",
        cta_dl_chrome: "Añadir extensión a Chrome",
        chip_ios: "iOS &amp; iPadOS (Split View)",
        chip_mac: "macOS Nativo",
        chip_browser_extensions: "Extensiones Safari y Chrome",
        chip_passkeys: "Passkeys &amp; 2FA",
        chip_history: "Historial de versiones",
        chip_env: "Entornos de desarrollo",
        chip_cli: "CLI de desarrollador &amp; Agent Skills",
        footer_privacy: "Política de privacidad",
        footer_terms: "Términos de servicio",
        footer_support: "Soporte"
    }
};

const extraTranslations = {
    en: {
        lang_label: "Language",
        feat7_link: "1Password migration guide →",
        footer_migrate_1p: "Switch from 1Password",
        m1p_title: "Migrate from 1Password to Passo | Local-First Password Manager",
        m1p_description: "Move from 1Password to Passo on iPhone, iPad, and Mac. Encrypted on-device with Master Password and biometrics, local backups, optional private iCloud sync, and direct .1pux import.",
        m1p_og_title: "Migrate from 1Password to Passo | Local-First Password Manager",
        m1p_og_description: "Move to Passo on iPhone, iPad, and Mac—encrypted locally with no Passo vault servers and direct .1pux import.",
        m1p_back: "&larr; Back to Passo",
        m1p_eyebrow: "<span class=\"pulse-dot\"></span> 1Password Migration",
        m1p_hero_title: "Move from 1Password to a <span class=\"text-gradient\">local-first vault.</span>",
        m1p_hero_text: "For iPhone, iPad, and Mac. Encrypted on your device with no Passo vault servers, and direct <code>.1pux</code> import.",
        m1p_hero_dl: "Download Passo",
        m1p_hero_jump: "See 3-step guide",
        m1p_arch_eyebrow: "Security architecture",
        m1p_arch_title: "No central server to target.",
        m1p_diag_aria: "Architecture diagram comparing cloud password managers with Passo local-first encryption",
        m1p_diag_cloud_label: "Cloud model",
        m1p_diag_device: "Your Device",
        m1p_diag_cloud_client: "Signs in to vendor backend",
        m1p_diag_vendor_dir: "User directory &amp; emails",
        m1p_diag_vendor_auth: "Auth / SRP &amp; recovery tokens",
        m1p_diag_vendor_vault: "Hosted cloud vault",
        m1p_diag_passo_label: "Passo",
        m1p_diag_bypass: "No Passo Servers",
        m1p_diag_local: "Encrypted on Device",
        m1p_diag_local_sub: "Master Password + Face ID / Touch ID",
        m1p_diag_e2e: "E2E Encrypted",
        m1p_diag_backup: "Local .passdata",
        m1p_diag_backup_sub: "Encrypted backups",
        m1p_diag_icloud: "Private iCloud",
        m1p_diag_icloud_sub: "Optional sync (Pro)",
        m1p_steps_eyebrow: "3-step migration",
        m1p_steps_title: "Import locally from .1pux.",
        m1p_step1_title: "Export .1pux",
        m1p_step1_copy: "In 1Password desktop: <strong>File &rarr; Export &rarr; 1PUX (<code>.1pux</code>)</strong>. Exporting leaves your 1Password data untouched; AirDrop it if importing on iPhone or iPad.",
        m1p_step2_title: "Import in Passo",
        m1p_step2_copy: "Open <strong>Settings &rarr; Data &rarr; Import &rarr; 1Password</strong> and pick your <code>.1pux</code> file. Your entire vault imports locally for free.",
        m1p_step3_title: "Clean up &amp; enable",
        m1p_step3_copy: "Delete the unencrypted <code>.1pux</code> file, empty Trash, and turn on <strong>Passo AutoFill</strong> in System Settings and Safari or Chrome.",
        m1p_footnote: "Imports logins, 2FA (TOTP), cards, notes, identities, SSH keys, and tags (passkeys &amp; attachments aren't transferred in <code>.1pux</code>). Full vault import is free; Passo Pro adds unlimited new items &amp; iCloud sync.",
        m1p_cta_title: "Ready to switch?",
        m1p_cta_dl: "Download for Mac &amp; iOS"
    },
    zh: {
        lang_label: "语言",
        feat7_link: "查看 1Password 迁移指南 →",
        footer_migrate_1p: "从 1Password 迁移",
        m1p_title: "从 1Password 迁移到 Passo | 本地优先密码管理器",
        m1p_description: "在 iPhone、iPad 与 Mac 上从 1Password 迁移到 Passo。设备本地加密、主密码与生物识别解锁、本地备份、可选私有 iCloud 同步，支持直接导入 .1pux。",
        m1p_og_title: "从 1Password 迁移到 Passo | 本地优先密码管理器",
        m1p_og_description: "支持 iPhone、iPad 与 Mac。本地加密、无 Passo 密码库服务器，直接导入 .1pux。",
        m1p_back: "&larr; 返回 Passo 首页",
        m1p_eyebrow: "<span class=\"pulse-dot\"></span> 1Password 迁移",
        m1p_hero_title: "从 1Password 迁移到<br><span class=\"text-gradient\">本地优先的密码库。</span>",
        m1p_hero_text: "适用于 iPhone、iPad 与 Mac。设备本地加密，不设 Passo 密码库服务器，支持 <code>.1pux</code> 直接导入。",
        m1p_hero_dl: "下载 Passo",
        m1p_hero_jump: "查看 3 步迁移",
        m1p_arch_eyebrow: "安全架构",
        m1p_arch_title: "不设可供攻击的中心服务器。",
        m1p_diag_aria: "对比云端密码管理器与 Passo 本地优先加密架构的示意图",
        m1p_diag_cloud_label: "传统云端",
        m1p_diag_device: "你的设备",
        m1p_diag_cloud_client: "连接并登录厂商后端",
        m1p_diag_vendor_dir: "用户目录与邮箱",
        m1p_diag_vendor_auth: "鉴权 / SRP 与恢复令牌",
        m1p_diag_vendor_vault: "托管云端密码库",
        m1p_diag_passo_label: "Passo",
        m1p_diag_bypass: "无 Passo 服务器",
        m1p_diag_local: "设备本地加密",
        m1p_diag_local_sub: "主密码 + Face ID / Touch ID",
        m1p_diag_e2e: "端到端加密",
        m1p_diag_backup: "本地 .passdata",
        m1p_diag_backup_sub: "加密自动备份",
        m1p_diag_icloud: "私有 iCloud",
        m1p_diag_icloud_sub: "可选同步 (Pro)",
        m1p_steps_eyebrow: "3 步迁移",
        m1p_steps_title: "本地导入 .1pux。",
        m1p_step1_title: "导出 .1pux",
        m1p_step1_copy: "在 1Password 桌面端点击 <strong>文件 &rarr; 导出 &rarr; 1PUX (<code>.1pux</code>)</strong>。导出不影响原密码库；若用 iPhone/iPad 导入，先隔空投送过去。",
        m1p_step2_title: "在 Passo 导入",
        m1p_step2_copy: "打开 <strong>设置 &rarr; 数据 &rarr; 导入 &rarr; 1Password</strong>，选择 <code>.1pux</code> 文件，全量免费本地导入。",
        m1p_step3_title: "清理并启用",
        m1p_step3_copy: "删除未加密的 <code>.1pux</code> 并清空废纸篓，随后在系统设置与 Safari/Chrome 中开启 <strong>Passo 自动填充</strong>。",
        m1p_footnote: "支持登录、2FA (TOTP)、银行卡、笔记、证件、SSH 密钥与标签（Passkeys 与附件不随 <code>.1pux</code> 迁入）。全量导入免费，Passo Pro 解锁无限新建项目与 iCloud 同步。",
        m1p_cta_title: "准备好迁移了吗？",
        m1p_cta_dl: "下载 Mac / iOS 版"
    },
    "zh-Hant": {
        lang_label: "語言",
        feat7_link: "查看 1Password 遷移指南 →",
        footer_migrate_1p: "從 1Password 遷移",
        m1p_title: "從 1Password 遷移至 Passo | 本地優先密碼管理器",
        m1p_description: "在 iPhone、iPad 與 Mac 上從 1Password 遷移至 Passo。裝置本地加密、主密碼與生物辨識解鎖、本地備份、可選私有 iCloud 同步，支援直接匯入 .1pux。",
        m1p_og_title: "從 1Password 遷移至 Passo | 本地優先密碼管理器",
        m1p_og_description: "支援 iPhone、iPad 與 Mac。本地加密、無 Passo 保管庫伺服器，直接匯入 .1pux。",
        m1p_back: "&larr; 返回 Passo 首頁",
        m1p_eyebrow: "<span class=\"pulse-dot\"></span> 1Password 遷移",
        m1p_hero_title: "從 1Password 遷移至<br><span class=\"text-gradient\">本地優先的保管庫。</span>",
        m1p_hero_text: "適用於 iPhone、iPad 與 Mac。裝置本地加密，無 Passo 保管庫伺服器，支援 <code>.1pux</code> 直接匯入。",
        m1p_hero_dl: "下載 Passo",
        m1p_hero_jump: "查看 3 步驟遷移",
        m1p_arch_eyebrow: "安全架構",
        m1p_arch_title: "不留可供攻擊的集中式伺服器。",
        m1p_diag_aria: "對比雲端密碼管理器與 Passo 本地優先加密架構的示意圖",
        m1p_diag_cloud_label: "傳統雲端",
        m1p_diag_device: "你的裝置",
        m1p_diag_cloud_client: "連線並登入廠商後端",
        m1p_diag_vendor_dir: "使用者目錄與電子郵件",
        m1p_diag_vendor_auth: "驗證 / SRP 與復原權杖",
        m1p_diag_vendor_vault: "託管雲端保管庫",
        m1p_diag_passo_label: "Passo",
        m1p_diag_bypass: "無 Passo 伺服器",
        m1p_diag_local: "裝置本地加密",
        m1p_diag_local_sub: "主密碼 + Face ID / Touch ID",
        m1p_diag_e2e: "端到端加密",
        m1p_diag_backup: "本地 .passdata",
        m1p_diag_backup_sub: "加密自動備份",
        m1p_diag_icloud: "私有 iCloud",
        m1p_diag_icloud_sub: "可選同步 (Pro)",
        m1p_steps_eyebrow: "3 步驟遷移",
        m1p_steps_title: "本地匯入 .1pux。",
        m1p_step1_title: "匯出 .1pux",
        m1p_step1_copy: "於 1Password 桌面版點擊 <strong>檔案 &rarr; 匯出 &rarr; 1PUX (<code>.1pux</code>)</strong>。匯出不會改動原保管庫；若用 iPhone/iPad 匯入，先以 AirDrop 傳送。",
        m1p_step2_title: "在 Passo 匯入",
        m1p_step2_copy: "開啟 <strong>設定 &rarr; 資料 &rarr; 匯入 &rarr; 1Password</strong>，選取 <code>.1pux</code> 檔案，完整保管庫皆可免費本地匯入。",
        m1p_step3_title: "清理並啟用",
        m1p_step3_copy: "刪除未加密的 <code>.1pux</code> 並清空垃圾桶，再於系統設定與 Safari/Chrome 開啟 <strong>Passo 自動填入</strong>。",
        m1p_footnote: "支援登入、2FA (TOTP)、信用卡、備忘錄、證件、SSH 金鑰與標籤（Passkeys 與附件不隨 <code>.1pux</code> 轉入）。完整匯入免費，Passo Pro 解鎖無限新增項目與 iCloud 同步。",
        m1p_cta_title: "準備好遷移了嗎？",
        m1p_cta_dl: "下載 Mac / iOS 版"
    },
    ja: {
        lang_label: "言語",
        feat7_link: "1Password 移行ガイドを見る →",
        footer_migrate_1p: "1Password から移行",
        m1p_title: "1Password から Passo へ移行 | ローカルファーストのパスワードマネージャー",
        m1p_description: "iPhone、iPad、Mac で 1Password から Passo へ移行。マスターパスワードと生体認証、ローカルバックアップ、任意のプライベート iCloud 同期、.1pux 直接インポートに対応。",
        m1p_og_title: "1Password から Passo へ移行 | ローカルファーストのパスワードマネージャー",
        m1p_og_description: "iPhone、iPad、Mac 対応。デバイス上で暗号化し、Passo 保管庫サーバーなしで .1pux を直接インポート。",
        m1p_back: "&larr; Passo ホームへ",
        m1p_eyebrow: "<span class=\"pulse-dot\"></span> 1Password 移行",
        m1p_hero_title: "1Password から、<br><span class=\"text-gradient\">ローカルファーストの保管庫へ。</span>",
        m1p_hero_text: "iPhone・iPad・Mac 対応。デバイス上で暗号化し、Passo の保管庫サーバーを持たず、<code>.1pux</code> から直接移行できます。",
        m1p_hero_dl: "Passo をダウンロード",
        m1p_hero_jump: "3ステップの手順を見る",
        m1p_arch_eyebrow: "セキュリティアーキテクチャ",
        m1p_arch_title: "標的となる中央サーバーを持たない設計。",
        m1p_diag_aria: "クラウド型パスワードマネージャーと Passo のローカルファースト暗号化を比較する図",
        m1p_diag_cloud_label: "クラウド型",
        m1p_diag_device: "あなたの端末",
        m1p_diag_cloud_client: "ベンダー基盤へサインイン",
        m1p_diag_vendor_dir: "ユーザーディレクトリ・メール",
        m1p_diag_vendor_auth: "認証 / SRP・復旧トークン",
        m1p_diag_vendor_vault: "ホスト型クラウド保管庫",
        m1p_diag_passo_label: "Passo",
        m1p_diag_bypass: "Passo サーバーなし",
        m1p_diag_local: "端末上で暗号化",
        m1p_diag_local_sub: "マスターパスワード + Face ID / Touch ID",
        m1p_diag_e2e: "E2E 暗号化",
        m1p_diag_backup: "ローカル .passdata",
        m1p_diag_backup_sub: "暗号化バックアップ",
        m1p_diag_icloud: "プライベート iCloud",
        m1p_diag_icloud_sub: "任意同期 (Pro)",
        m1p_steps_eyebrow: "3ステップ移行",
        m1p_steps_title: ".1pux をローカルでインポート。",
        m1p_step1_title: ".1pux をエクスポート",
        m1p_step1_copy: "デスクトップ版 1Password で <strong>ファイル &rarr; エクスポート &rarr; 1PUX (<code>.1pux</code>)</strong>。元データは変更されません（iPhone/iPad へは AirDrop で転送）。",
        m1p_step2_title: "Passo にインポート",
        m1p_step2_copy: "<strong>設定 &rarr; データ &rarr; インポート &rarr; 1Password</strong> から <code>.1pux</code> を選択。保管庫全体を無料でインポートできます。",
        m1p_step3_title: "削除して自動入力を有効化",
        m1p_step3_copy: "暗号化されていない <code>.1pux</code> を削除しゴミ箱を空にした後、システム設定や Safari / Chrome で <strong>Passo 自動入力</strong>を有効化。",
        m1p_footnote: "ログイン、2FA (TOTP)、カード、メモ、身分証、SSH キー、タグに対応（パスキーと添付ファイルは <code>.1pux</code> で自動移行されません）。全件インポートは無料、Pro で無制限の新規作成と iCloud 同期を追加できます。",
        m1p_cta_title: "移行を始めますか？",
        m1p_cta_dl: "Mac / iOS 版をダウンロード"
    },
    es: {
        lang_label: "Idioma",
        feat7_link: "Guía de migración desde 1Password →",
        footer_migrate_1p: "Cambiar desde 1Password",
        m1p_title: "Migrar de 1Password a Passo | Gestor de contraseñas local",
        m1p_description: "Pasa de 1Password a Passo en iPhone, iPad y Mac. Cifrado local con contraseña maestra y biometría, copias locales, iCloud privado opcional e importación .1pux.",
        m1p_og_title: "Migrar de 1Password a Passo | Gestor de contraseñas local",
        m1p_og_description: "Para iPhone, iPad y Mac: cifrado en tu dispositivo, sin servidores de bóveda de Passo e importación directa .1pux.",
        m1p_back: "&larr; Volver a Passo",
        m1p_eyebrow: "<span class=\"pulse-dot\"></span> Migración desde 1Password",
        m1p_hero_title: "Pasa de 1Password a una <span class=\"text-gradient\">bóveda local primero.</span>",
        m1p_hero_text: "Para iPhone, iPad y Mac. Cifrado en tu dispositivo, sin servidores de bóveda de Passo e importación directa desde <code>.1pux</code>.",
        m1p_hero_dl: "Descargar Passo",
        m1p_hero_jump: "Ver guía en 3 pasos",
        m1p_arch_eyebrow: "Arquitectura de seguridad",
        m1p_arch_title: "Sin servidor central que atacar.",
        m1p_diag_aria: "Diagrama que compara gestores en la nube con el cifrado local de Passo",
        m1p_diag_cloud_label: "Modelo nube",
        m1p_diag_device: "Tu dispositivo",
        m1p_diag_cloud_client: "Inicia sesión en el proveedor",
        m1p_diag_vendor_dir: "Directorio y correos",
        m1p_diag_vendor_auth: "Auth / SRP y recuperación",
        m1p_diag_vendor_vault: "Bóveda en la nube",
        m1p_diag_passo_label: "Passo",
        m1p_diag_bypass: "Sin servidores de Passo",
        m1p_diag_local: "Cifrado en el dispositivo",
        m1p_diag_local_sub: "Contraseña maestra + Face ID / Touch ID",
        m1p_diag_e2e: "Cifrado E2E",
        m1p_diag_backup: ".passdata local",
        m1p_diag_backup_sub: "Copias cifradas",
        m1p_diag_icloud: "iCloud privado",
        m1p_diag_icloud_sub: "Sincronización opcional (Pro)",
        m1p_steps_eyebrow: "Migración en 3 pasos",
        m1p_steps_title: "Importa localmente desde .1pux.",
        m1p_step1_title: "Exporta .1pux",
        m1p_step1_copy: "En 1Password de escritorio: <strong>Archivo &rarr; Exportar &rarr; 1PUX (<code>.1pux</code>)</strong>. Exportar no altera tus datos de 1Password; usa AirDrop si importas en iPhone o iPad.",
        m1p_step2_title: "Importa en Passo",
        m1p_step2_copy: "Abre <strong>Ajustes &rarr; Datos &rarr; Importar &rarr; 1Password</strong> y elige tu archivo <code>.1pux</code>. Toda tu bóveda se importa gratis.",
        m1p_step3_title: "Limpia y activa",
        m1p_step3_copy: "Borra el archivo <code>.1pux</code> sin cifrar, vacía la Papelera y activa el <strong>Autorrelleno de Passo</strong> en Ajustes y Safari o Chrome.",
        m1p_footnote: "Importa inicios, 2FA (TOTP), tarjetas, notas, identidades, claves SSH y etiquetas (passkeys y adjuntos no se transfieren en <code>.1pux</code>). La importación completa es gratis; Passo Pro añade elementos nuevos ilimitados e iCloud.",
        m1p_cta_title: "¿Listo para cambiar?",
        m1p_cta_dl: "Descargar para Mac e iOS"
    }
};

Object.keys(translations).forEach((lang) => {
    if (extraTranslations[lang]) {
        Object.assign(translations[lang], extraTranslations[lang]);
    }
});

const hasTranslation = (lang) => Object.prototype.hasOwnProperty.call(translations, lang);

window.updatePricingDisplay = function(lang) {
    if (!hasTranslation(lang)) return;
    const toggleAnnual = document.getElementById('toggle-annual');
    const premiumPriceAmount = document.getElementById('premium-price-amount');
    const premiumPricePeriod = document.getElementById('premium-price-period');
    const premiumPriceNote = document.getElementById('premium-price-note');
    if (premiumPriceAmount && premiumPricePeriod && premiumPriceNote) {
        const isAnnual = toggleAnnual ? toggleAnnual.classList.contains('active') : true;
        if (isAnnual) {
            premiumPriceAmount.textContent = '$9.99';
            premiumPricePeriod.textContent = translations[lang].plan_premium_period_annual || '/year';
            premiumPriceNote.textContent = translations[lang].price_note_annual || '≈ $0.83/mo · 1 Month Free Trial';
        } else {
            premiumPriceAmount.textContent = '$0.99';
            premiumPricePeriod.textContent = translations[lang].plan_premium_period_monthly || '/month';
            premiumPriceNote.textContent = translations[lang].price_note_monthly || '$0.99/mo · 1 Month Free Trial';
        }
    }
};

window.setLanguage = function(lang, { updateUrl = false } = {}) {
    if (!hasTranslation(lang)) return;
    
    document.documentElement.lang = lang;
    localStorage.setItem('passo_lang', lang);
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            if (el.tagName === 'TITLE') {
                document.title = translations[lang][key];
            } else if (el.tagName === 'META') {
                el.setAttribute('content', translations[lang][key]);
            } else {
                el.innerHTML = translations[lang][key];
            }
        }
    });

    document.querySelectorAll('[data-i18n-content]').forEach(el => {
        const key = el.getAttribute('data-i18n-content');
        if (translations[lang][key]) {
            el.setAttribute('content', translations[lang][key]);
        }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const key = el.getAttribute('data-i18n-aria');
        if (translations[lang][key]) {
            el.setAttribute('aria-label', translations[lang][key]);
        }
    });

    const isDefaultHomePage = Boolean(document.querySelector('meta[property="og:title"]:not([data-i18n-content])'));
    if (isDefaultHomePage) {
        const socialMeta = {
            'meta[property="og:title"]': 'og_title',
            'meta[property="og:description"]': 'og_description',
            'meta[name="twitter:title"]': 'og_title',
            'meta[name="twitter:description"]': 'og_description'
        };
        Object.entries(socialMeta).forEach(([selector, key]) => {
            const meta = document.querySelector(selector);
            if (meta && translations[lang][key]) {
                meta.setAttribute('content', translations[lang][key]);
            }
        });
    }

    const localeMap = { en: 'en_US', zh: 'zh_CN', 'zh-Hant': 'zh_TW', ja: 'ja_JP', es: 'es_ES' };
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale && localeMap[lang]) {
        ogLocale.setAttribute('content', localeMap[lang]);
    }

    if (updateUrl) {
        const url = new URL(window.location.href);
        if (lang === 'en') {
            url.searchParams.delete('lang');
        } else {
            url.searchParams.set('lang', lang);
        }
        window.history.replaceState({}, '', url);
    }

    updatePricingDisplay(lang);
};

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('passo_lang');
    const browserLang = (navigator.language || '').toLowerCase();
    
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    
    let defaultLang = 'en';
    if (urlLang && hasTranslation(urlLang)) {
        defaultLang = urlLang;
    } else if (savedLang && hasTranslation(savedLang)) {
        defaultLang = savedLang;
    } else if (browserLang.startsWith('zh-tw') || browserLang.startsWith('zh-hk') || browserLang.startsWith('zh-hant')) {
        defaultLang = 'zh-Hant';
    } else if (browserLang.startsWith('zh')) {
        defaultLang = 'zh';
    } else if (browserLang.startsWith('ja')) {
        defaultLang = 'ja';
    } else if (browserLang.startsWith('es')) {
        defaultLang = 'es';
    }
    
    const select = document.getElementById('lang-select');
    if (select) {
        select.value = defaultLang;
    }
    
    // Set language first to render texts
    setLanguage(defaultLang);

    const menuToggle = document.querySelector('.menu-toggle');
    const primaryNav = document.getElementById('primary-nav');
    if (menuToggle && primaryNav) {
        menuToggle.addEventListener('click', () => {
            const isOpen = primaryNav.classList.toggle('is-open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });
        primaryNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
            primaryNav.classList.remove('is-open');
            menuToggle.setAttribute('aria-expanded', 'false');
        }));
    }

    // Pricing toggle listeners
    const toggleAnnual = document.getElementById('toggle-annual');
    const toggleMonthly = document.getElementById('toggle-monthly');
    const premiumPriceAmount = document.getElementById('premium-price-amount');

    if (toggleAnnual && toggleMonthly && premiumPriceAmount) {
        let priceChangeTimeout;
        const updatePrice = () => {
            clearTimeout(priceChangeTimeout);
            premiumPriceAmount.classList.add('changing');
            priceChangeTimeout = setTimeout(() => {
                updatePricingDisplay(document.documentElement.lang || 'en');
                premiumPriceAmount.classList.remove('changing');
            }, 250);
        };

        toggleAnnual.addEventListener('click', () => {
            if (!toggleAnnual.classList.contains('active')) {
                toggleAnnual.classList.add('active');
                toggleAnnual.setAttribute('aria-pressed', 'true');
                toggleMonthly.classList.remove('active');
                toggleMonthly.setAttribute('aria-pressed', 'false');
                updatePrice();
            }
        });

        toggleMonthly.addEventListener('click', () => {
            if (!toggleMonthly.classList.contains('active')) {
                toggleMonthly.classList.add('active');
                toggleMonthly.setAttribute('aria-pressed', 'true');
                toggleAnnual.classList.remove('active');
                toggleAnnual.setAttribute('aria-pressed', 'false');
                updatePrice();
            }
        });
    }
});
