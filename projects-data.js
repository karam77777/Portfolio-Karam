/**
 * Portfolio Data & Cloud Integration Layer (Firebase Firestore + ImgBB + Local Cache)
 * Supports Dynamic Custom Categories + Projects! Free Forever & Never Pauses!
 */

(function(window) {
  'use strict';

  const STORAGE_KEY = 'karam_portfolio_projects_v1';
  const CATEGORIES_KEY = 'karam_portfolio_categories_v1';
  const CLOUD_CONFIG_KEY = 'karam_firebase_config_v1';
  const AUTH_KEY = 'karam_admin_auth_v1';
  const PWD_KEY = 'karam_admin_pwd_v1';
  const DEFAULT_PWD = 'karam2025';
  const COLLECTION_NAME = 'projects';
  const META_CATEGORIES_DOC_ID = '_meta_categories';

  const DEFAULT_CATEGORIES = [
    {
      id: 'socialMedia',
      name: 'تصاميم السوشيال ميديا',
      enName: 'Social Media Designs',
      shortName: 'سوشيال ميديا',
      type: 'image',
      icon: 'fab fa-instagram',
      isDefault: true
    },
    {
      id: 'reels',
      name: 'المونتاج والفيديو ريلز',
      enName: 'Montag & Video Editing',
      shortName: 'مونتاج وريلز',
      type: 'video',
      icon: 'fas fa-film',
      isDefault: true
    },
    {
      id: 'print',
      name: 'تصميم المطبوعات',
      enName: 'Print Design',
      shortName: 'مطبوعات',
      type: 'image',
      icon: 'fas fa-print',
      isDefault: true
    },
    {
      id: 'visualIdentity',
      name: 'الهوية البصرية والعلامات التجارية',
      enName: 'Visual Identity',
      shortName: 'هوية بصرية',
      type: 'image',
      icon: 'fas fa-fingerprint',
      isDefault: true
    },
    {
      id: 'brochure',
      name: 'تصميم الكتب والبروشورات',
      enName: 'Brochure & Book Design',
      shortName: 'كتب وبروشورات',
      type: 'image',
      icon: 'fas fa-book-open',
      isDefault: true
    },
    {
      id: 'package',
      name: 'تصميم التغليف والعلب والإعلانات',
      enName: 'Package Design & Advertising',
      shortName: 'تغليف وإعلانات',
      type: 'image',
      icon: 'fas fa-box-open',
      isDefault: true
    }
  ];

  // Legacy map reference for backward compatibility
  const CATEGORIES = {};
  DEFAULT_CATEGORIES.forEach(c => { CATEGORIES[c.id] = c; });

  // 82 Initial extracted projects
  const DEFAULT_PROJECTS = [
    // ── SOCIAL MEDIA (53 items) ──
    { id: 'sm_1', category: 'socialMedia', title: 'Social Media Post 1', image: 'Portfolio/Social Media/1%20(1).jpg', subCategory: 'Social Media' },
    { id: 'sm_2', category: 'socialMedia', title: 'Social Media Post 2', image: 'Portfolio/Social Media/1%20(3).jpg', subCategory: 'Social Media' },
    { id: 'sm_3', category: 'socialMedia', title: 'Social Media Post 3', image: 'Portfolio/Social Media/1%20(4).jpg', subCategory: 'Social Media' },
    { id: 'sm_4', category: 'socialMedia', title: 'Social Media Post 4', image: 'Portfolio/Social Media/1%20(5).jpg', subCategory: 'Social Media' },
    { id: 'sm_5', category: 'socialMedia', title: 'Social Media Post 5', image: 'Portfolio/Social Media/1%20(6).jpg', subCategory: 'Social Media' },
    { id: 'sm_6', category: 'socialMedia', title: 'Social Media Post 6', image: 'Portfolio/Social Media/2%20(1).jpg', subCategory: 'Social Media' },
    { id: 'sm_7', category: 'socialMedia', title: 'Social Media Post 7', image: 'Portfolio/Social Media/2%20(2).jpg', subCategory: 'Social Media' },
    { id: 'sm_8', category: 'socialMedia', title: 'Social Media Post 8', image: 'Portfolio/Social Media/2%20(5).jpg', subCategory: 'Social Media' },
    { id: 'sm_9', category: 'socialMedia', title: 'Social Media Post 9', image: 'Portfolio/Social Media/2%20(6).jpg', subCategory: 'Social Media' },
    { id: 'sm_10', category: 'socialMedia', title: 'Social Media Post 10', image: 'Portfolio/Social Media/2%20(7).jpg', subCategory: 'Social Media' },
    { id: 'sm_11', category: 'socialMedia', title: 'Social Media Post 11', image: 'Portfolio/Social Media/2%20(8).jpg', subCategory: 'Social Media' },
    { id: 'sm_12', category: 'socialMedia', title: 'Social Media Post 12', image: 'Portfolio/Social Media/2%20(9).jpg', subCategory: 'Social Media' },
    { id: 'sm_13', category: 'socialMedia', title: 'Social Media Post 13', image: 'Portfolio/Social Media/3%20(1).jpg', subCategory: 'Social Media' },
    { id: 'sm_14', category: 'socialMedia', title: 'Social Media Post 14', image: 'Portfolio/Social Media/3%20(5).jpg', subCategory: 'Social Media' },
    { id: 'sm_15', category: 'socialMedia', title: 'Social Media Post 15', image: 'Portfolio/Social Media/3%20(6).jpg', subCategory: 'Social Media' },
    { id: 'sm_16', category: 'socialMedia', title: 'Social Media Post 16', image: 'Portfolio/Social Media/3%20(7).jpg', subCategory: 'Social Media' },
    { id: 'sm_17', category: 'socialMedia', title: 'Social Media Post 17', image: 'Portfolio/Social Media/3%20(8).jpg', subCategory: 'Social Media' },
    { id: 'sm_18', category: 'socialMedia', title: 'Social Media Post 18', image: 'Portfolio/Social Media/4%20(1).jpg', subCategory: 'Social Media' },
    { id: 'sm_19', category: 'socialMedia', title: 'Social Media Post 19', image: 'Portfolio/Social Media/4%20(1).png', subCategory: 'Social Media' },
    { id: 'sm_20', category: 'socialMedia', title: 'Social Media Post 20', image: 'Portfolio/Social Media/4%20(2).jpg', subCategory: 'Social Media' },
    { id: 'sm_21', category: 'socialMedia', title: 'Social Media Post 21', image: 'Portfolio/Social Media/4%20(3).jpg', subCategory: 'Social Media' },
    { id: 'sm_22', category: 'socialMedia', title: 'Social Media Post 22', image: 'Portfolio/Social Media/4%20(7).png', subCategory: 'Social Media' },
    { id: 'sm_23', category: 'socialMedia', title: 'Social Media Post 23', image: 'Portfolio/Social Media/4%20(8).png', subCategory: 'Social Media' },
    { id: 'sm_24', category: 'socialMedia', title: 'Social Media Post 24', image: 'Portfolio/Social Media/4%20(9).png', subCategory: 'Social Media' },
    { id: 'sm_25', category: 'socialMedia', title: 'Social Media Post 25', image: 'Portfolio/Social Media/4%20(10).png', subCategory: 'Social Media' },
    { id: 'sm_26', category: 'socialMedia', title: 'Social Media Post 26', image: 'Portfolio/Social Media/4%20(11).png', subCategory: 'Social Media' },
    { id: 'sm_27', category: 'socialMedia', title: 'Social Media Post 27', image: 'Portfolio/Social Media/5%20(1).jpg', subCategory: 'Social Media' },
    { id: 'sm_28', category: 'socialMedia', title: 'Social Media Post 28', image: 'Portfolio/Social Media/5%20(3).jpg', subCategory: 'Social Media' },
    { id: 'sm_29', category: 'socialMedia', title: 'Social Media Post 29', image: 'Portfolio/Social Media/5%20(4).jpg', subCategory: 'Social Media' },
    { id: 'sm_30', category: 'socialMedia', title: 'Social Media Post 30', image: 'Portfolio/Social Media/5%20(5).jpg', subCategory: 'Social Media' },
    { id: 'sm_31', category: 'socialMedia', title: 'Social Media Post 31', image: 'Portfolio/Social Media/5%20(6).jpg', subCategory: 'Social Media' },
    { id: 'sm_32', category: 'socialMedia', title: 'Social Media Post 32', image: 'Portfolio/Social Media/5%20(7).jpg', subCategory: 'Social Media' },
    { id: 'sm_33', category: 'socialMedia', title: 'Social Media Post 33', image: 'Portfolio/Social Media/5%20(8).jpg', subCategory: 'Social Media' },
    { id: 'sm_34', category: 'socialMedia', title: 'Social Media Post 34', image: 'Portfolio/Social Media/5%20(9).jpg', subCategory: 'Social Media' },
    { id: 'sm_35', category: 'socialMedia', title: 'Social Media Post 35', image: 'Portfolio/Social Media/5%20(10).jpg', subCategory: 'Social Media' },
    { id: 'sm_36', category: 'socialMedia', title: 'Social Media Post 36', image: 'Portfolio/Social Media/6%20(1).jpg', subCategory: 'Social Media' },
    { id: 'sm_37', category: 'socialMedia', title: 'Social Media Post 37', image: 'Portfolio/Social Media/6%20(2).jpg', subCategory: 'Social Media' },
    { id: 'sm_38', category: 'socialMedia', title: 'Social Media Post 38', image: 'Portfolio/Social Media/6%20(3).jpg', subCategory: 'Social Media' },
    { id: 'sm_39', category: 'socialMedia', title: 'Social Media Post 39', image: 'Portfolio/Social Media/6%20(4).jpg', subCategory: 'Social Media' },
    { id: 'sm_40', category: 'socialMedia', title: 'Social Media Post 40', image: 'Portfolio/Social Media/6%20(5).jpg', subCategory: 'Social Media' },
    { id: 'sm_41', category: 'socialMedia', title: 'Social Media Post 41', image: 'Portfolio/Social Media/6%20(6).jpg', subCategory: 'Social Media' },
    { id: 'sm_42', category: 'socialMedia', title: 'Social Media Post 42', image: 'Portfolio/Social Media/6%20(7).jpg', subCategory: 'Social Media' },
    { id: 'sm_43', category: 'socialMedia', title: 'Social Media Post 43', image: 'Portfolio/Social Media/6%20(8).jpg', subCategory: 'Social Media' },
    { id: 'sm_44', category: 'socialMedia', title: 'Social Media Post 44', image: 'Portfolio/Social Media/6%20(9).jpg', subCategory: 'Social Media' },
    { id: 'sm_45', category: 'socialMedia', title: 'Social Media Post 45', image: 'Portfolio/Social Media/6%20(10).jpg', subCategory: 'Social Media' },
    { id: 'sm_46', category: 'socialMedia', title: 'Social Media Post 46', image: 'Portfolio/Social Media/7%20(1).jpg', subCategory: 'Social Media' },
    { id: 'sm_47', category: 'socialMedia', title: 'Social Media Post 47', image: 'Portfolio/Social Media/7%20(2).jpg', subCategory: 'Social Media' },
    { id: 'sm_48', category: 'socialMedia', title: 'Social Media Post 48', image: 'Portfolio/Social Media/7%20(3).jpg', subCategory: 'Social Media' },
    { id: 'sm_49', category: 'socialMedia', title: 'Social Media Post 49', image: 'Portfolio/Social Media/7%20(4).jpg', subCategory: 'Social Media' },
    { id: 'sm_50', category: 'socialMedia', title: 'Social Media Post 50', image: 'Portfolio/Social Media/8%20(1).jpg', subCategory: 'Social Media' },
    { id: 'sm_51', category: 'socialMedia', title: 'Social Media Post 51', image: 'Portfolio/Social Media/8%20(2).jpg', subCategory: 'Social Media' },
    { id: 'sm_52', category: 'socialMedia', title: 'Social Media Post 52', image: 'Portfolio/Social Media/8%20(3).jpg', subCategory: 'Social Media' },
    { id: 'sm_53', category: 'socialMedia', title: 'Social Media Post 53', image: 'Portfolio/Social Media/8%20(4).jpg', subCategory: 'Social Media' },

    // ── MONTAG & REELS (13 items) ──
    { id: 'reel_1', category: 'reels', title: '100ج تكفي تبدأ محفظة استثمارية ناجحة؟', videoUrl: 'Portfolio/Reels/100ج تكفي تبدأ محفظة استثمارية ناجحة؟.mp4', poster: 'Portfolio/Reels/Cover/100ج تكفي تبدأ محفظة استثمارية ناجحة؟.jpg', subCategory: 'Montag' },
    { id: 'reel_2', category: 'reels', title: 'خمس أخطاء في البورصة', videoUrl: 'Portfolio/Reels/5 أخطاء في البورصة.mp4', poster: 'Portfolio/Reels/Cover/5 أخطاء في البورصة.jpg', subCategory: 'Montag' },
    { id: 'reel_3', category: 'reels', title: 'الأسهم الاسلامية الجزء الـ1', videoUrl: 'Portfolio/Reels/الأسهم الاسلامية الجزء الـ1.mp4', poster: 'Portfolio/Reels/Cover/الأسهم الاسلامية الجزء الـ1.jpg', subCategory: 'Montag' },
    { id: 'reel_4', category: 'reels', title: 'الأسهم الاسلامية الجزء الـ2', videoUrl: 'Portfolio/Reels/الأسهم الاسلامية الجزء الـ2.mp4', poster: 'Portfolio/Reels/Cover/الأسهم الاسلامية الجزء الـ2.jpg', subCategory: 'Montag' },
    { id: 'reel_5', category: 'reels', title: 'الذهب 2', videoUrl: 'Portfolio/Reels/الذهب 2.mp4', poster: 'Portfolio/Reels/Cover/الذهب 2.jpg', subCategory: 'Montag' },
    { id: 'reel_6', category: 'reels', title: 'العاطفة أخطر عدو للمستثمر', videoUrl: 'Portfolio/Reels/العاطفة أخطر عدو للمستثمر.mp4', poster: 'Portfolio/Reels/Cover/العاطفة أخطر عدو للمستثمر.jpeg', subCategory: 'Montag' },
    { id: 'reel_7', category: 'reels', title: 'القيمه العادله (1)', videoUrl: 'Portfolio/Reels/القيمه العادله (1).mp4', poster: 'Portfolio/Reels/Cover/القيمه العادله (1).jpg', subCategory: 'Montag' },
    { id: 'reel_8', category: 'reels', title: 'القيمة العادلة (2)', videoUrl: 'Portfolio/Reels/القيمة العادلة (2).mp4', poster: 'Portfolio/Reels/Cover/القيمة العادلة (2).png', subCategory: 'Montag' },
    { id: 'reel_9', category: 'reels', title: 'القيمة العادلة (3)', videoUrl: 'Portfolio/Reels/القيمة العادلة (3).mp4', poster: 'Portfolio/Reels/Cover/القيمة العادلة (3).jpg', subCategory: 'Montag' },
    { id: 'reel_10', category: 'reels', title: 'القيمة العادلة (4)', videoUrl: 'Portfolio/Reels/القيمة العادلة (4).mp4', poster: 'Portfolio/Reels/Cover/القيمة العادلة (4).jpg', subCategory: 'Montag' },
    { id: 'reel_11', category: 'reels', title: 'شهادة الـ18%', videoUrl: 'Portfolio/Reels/شهادة الـ18.mp4', poster: 'Portfolio/Reels/Cover/شهادة الـ18.jpg', subCategory: 'Montag' },
    { id: 'reel_12', category: 'reels', title: 'قصة بشمهندس أحمد', videoUrl: 'Portfolio/Reels/قصه بشمهندس احمد.mp4', poster: 'Portfolio/Reels/Cover/قصه بشمهندس احمد.jpg', subCategory: 'Montag' },
    { id: 'reel_13', category: 'reels', title: 'يعني إيه توزيعات أرباح أو كوبونات', videoUrl: 'Portfolio/Reels/يعني اية توزيعات ارباح او كوبونات.mp4', poster: 'Portfolio/Reels/Cover/يعني اية توزيعات ارباح او كوبونات.jpg', subCategory: 'Montag' },

    // ── PRINT DESIGN (6 items) ──
    { id: 'print_1', category: 'print', title: 'Flyers Design Vol.1', image: 'Portfolio/Print Design/Flyers v1-01.jpg', subCategory: 'Print Design' },
    { id: 'print_2', category: 'print', title: 'Letterhead Design', image: 'Portfolio/Print Design/Letterhead V1-01.jpg', subCategory: 'Print Design' },
    { id: 'print_3', category: 'print', title: 'Post Card', image: 'Portfolio/Print Design/Post Card-01.jpg', subCategory: 'Print Design' },
    { id: 'print_4', category: 'print', title: 'Calendar Design', image: 'Portfolio/Print Design/calender v11-01.jpg', subCategory: 'Print Design' },
    { id: 'print_5', category: 'print', title: 'Flyers Design Vol.2', image: 'Portfolio/Print Design/Vol .2 -01.jpg', subCategory: 'Print Design' },
    { id: 'print_6', category: 'print', title: 'Notebook Designs', image: 'Portfolio/Print Design/Vol.1-01 (2).jpg', subCategory: 'Print Design' },

    // ── VISUAL IDENTITY (3 items) ──
    { id: 'vi_1', category: 'visualIdentity', title: 'Egychem Co.', image: 'Portfolio/Visual Identity/Egychem visual identity.jpg', subCategory: 'Visual Identity' },
    { id: 'vi_2', category: 'visualIdentity', title: 'Money Talks', image: 'Portfolio/Visual Identity/Money Talk-01.jpg', subCategory: 'Visual Identity' },
    { id: 'vi_3', category: 'visualIdentity', title: 'Nabd AlMuashir', image: 'Portfolio/Visual Identity/NABD ALMUASHIR.jpg', subCategory: 'Visual Identity' },

    // ── BROCHURE & BOOK (4 items) ──
    { id: 'bb_1', category: 'brochure', title: 'Brochure Vol.1', image: 'Portfolio/Brochure & Book/Brochure V1-01.jpg', subCategory: 'Brochure' },
    { id: 'bb_2', category: 'brochure', title: 'Book Vol.1', image: 'Portfolio/Brochure & Book/Vol.1-01 (4).jpg', subCategory: 'Book Design' },
    { id: 'bb_3', category: 'brochure', title: 'Book Vol.2', image: 'Portfolio/Brochure & Book/Vol.1-02.jpg', subCategory: 'Book Design' },
    { id: 'bb_4', category: 'brochure', title: 'Brochure Vol.2', image: 'Portfolio/Brochure & Book/Vol.2-01.jpg', subCategory: 'Brochure' },

    // ── PACKAGE DESIGN & ADVERTISING (3 items) ──
    { id: 'pkg_1', category: 'package', title: 'Product Packaging', image: 'Portfolio/Package Design/Vol.1-01.jpg', subCategory: 'Packaging' },
    { id: 'pkg_2', category: 'package', title: 'Roll-up designs', image: 'Portfolio/Advertising/Vol.1-01 (3).jpg', subCategory: 'Advertising' },
    { id: 'pkg_3', category: 'package', title: 'Banners V1', image: 'Portfolio/Advertising/banners V1-01.jpg', subCategory: 'Advertising' }
  ];

  // Active Firebase Firestore instance
  let dbInstance = null;
  let activeAppName = 'karamPortfolioApp';

  function getCloudConfig() {
    try {
      const stored = localStorage.getItem(CLOUD_CONFIG_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.firebase && parsed.firebase.apiKey && parsed.firebase.projectId) {
          return parsed;
        }
      }
    } catch (_) {}

    if (window.CLOUD_CONFIG && window.CLOUD_CONFIG.firebase && window.CLOUD_CONFIG.firebase.apiKey && window.CLOUD_CONFIG.firebase.projectId) {
      return window.CLOUD_CONFIG;
    }

    return null;
  }

  function getFirestore() {
    if (dbInstance) return dbInstance;
    const cfg = getCloudConfig();
    if (!cfg || !cfg.firebase || !cfg.firebase.apiKey || !cfg.firebase.projectId || !window.firebase) {
      return null;
    }

    try {
      let app = window.firebase.apps.find(a => a.name === activeAppName);
      if (!app) {
        app = window.firebase.initializeApp(cfg.firebase, activeAppName);
      }
      dbInstance = app.firestore();
      return dbInstance;
    } catch (err) {
      console.error('Firebase initialization error:', err);
      return null;
    }
  }

  function normalizeProject(obj, fallbackOrder) {
    return {
      id: obj.id,
      category: obj.category || 'socialMedia',
      title: obj.title || 'Untitled Project',
      image: obj.image || '',
      videoUrl: obj.videoUrl || '',
      poster: obj.poster || '',
      subCategory: obj.subCategory || '',
      description: obj.description || '',
      link: obj.link || '',
      createdAt: obj.createdAt || new Date(Date.now() - (fallbackOrder || 0) * 1000).toISOString()
    };
  }

  const PortfolioData = {
    CATEGORIES,
    DEFAULT_CATEGORIES,
    DEFAULT_PROJECTS,

    /* ── CATEGORIES MANAGEMENT ── */

    /**
     * Get all categories (default 6 + any custom categories added from dashboard)
     */
    getCategories: function() {
      let custom = [];
      try {
        const stored = localStorage.getItem(CATEGORIES_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) custom = parsed;
        }
      } catch (_) {}

      // Merge: keep all defaults + append custom categories whose id isn't in defaults
      const defaultIds = new Set(DEFAULT_CATEGORIES.map(c => c.id));
      const merged = [...DEFAULT_CATEGORIES];
      custom.forEach(c => {
        if (c && c.id && !defaultIds.has(c.id)) {
          merged.push({
            id: c.id,
            name: c.name || c.enName || c.id,
            enName: c.enName || c.name || c.id,
            shortName: c.shortName || c.name || c.enName || c.id,
            type: c.type === 'video' ? 'video' : 'image',
            icon: c.icon || (c.type === 'video' ? 'fas fa-video' : 'fas fa-folder'),
            isDefault: false
          });
        }
      });
      return merged;
    },

    getCategoryMap: function() {
      const map = {};
      this.getCategories().forEach(c => { map[c.id] = c; });
      return map;
    },

    getCustomCategories: function() {
      return this.getCategories().filter(c => !c.isDefault);
    },

    saveCustomCategoriesLocal: function(customCategories) {
      try {
        localStorage.setItem(CATEGORIES_KEY, JSON.stringify(customCategories));
      } catch (_) {}
    },

    /**
     * Sync custom categories to Firestore inside projects/_meta_categories
     */
    syncCategoriesToCloud: async function(customCategories) {
      const db = getFirestore();
      if (!db) return;
      try {
        await db.collection(COLLECTION_NAME).doc(META_CATEGORIES_DOC_ID).set({
          _isMeta: true,
          categories: customCategories,
          updatedAt: new Date().toISOString()
        });
      } catch (err) {
        console.error('Error syncing categories to Firestore:', err);
      }
    },

    /**
     * Add a new custom category
     */
    addCategory: async function({ name, enName, type, icon }) {
      const cleanName = (name || '').trim();
      const cleanEn = (enName || cleanName).trim();
      if (!cleanName) throw new Error('يرجى إدخال اسم القسم');

      // Generate a clean URL-safe ID
      const slug = cleanEn
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_|_$/g, '');
      const id = 'cat_' + (slug || 'custom') + '_' + Date.now().toString(36).slice(-4);

      const newCat = {
        id,
        name: cleanName,
        enName: cleanEn,
        shortName: cleanName,
        type: type === 'video' ? 'video' : 'image',
        icon: icon || (type === 'video' ? 'fas fa-video' : 'fas fa-wand-magic-sparkles'),
        isDefault: false
      };

      const custom = this.getCustomCategories();
      custom.push(newCat);
      this.saveCustomCategoriesLocal(custom);
      await this.syncCategoriesToCloud(custom);

      return newCat;
    },

    /**
     * Delete a custom category (default categories are protected)
     */
    deleteCategory: async function(id) {
      const custom = this.getCustomCategories();
      const filtered = custom.filter(c => c.id !== id);
      if (filtered.length === custom.length) return false;

      this.saveCustomCategoriesLocal(filtered);
      await this.syncCategoriesToCloud(filtered);
      return true;
    },

    /* ── CLOUD CONNECTION ── */

    isCloudReady: function() {
      return !!getFirestore();
    },

    getCloudConfig,

    saveCloudConfig: function(firebaseConfig, imgbbApiKey = '') {
      const cfg = {
        firebase: {
          apiKey: (firebaseConfig.apiKey || '').trim(),
          authDomain: (firebaseConfig.authDomain || '').trim(),
          projectId: (firebaseConfig.projectId || '').trim(),
          storageBucket: (firebaseConfig.storageBucket || '').trim(),
          messagingSenderId: (firebaseConfig.messagingSenderId || '').trim(),
          appId: (firebaseConfig.appId || '').trim()
        },
        imgbbApiKey: (imgbbApiKey || '').trim()
      };
      localStorage.setItem(CLOUD_CONFIG_KEY, JSON.stringify(cfg));

      dbInstance = null;
      activeAppName = 'karamPortfolioApp_' + Date.now();
      return this.isCloudReady();
    },

    testConnection: async function(firebaseConfig) {
      if (!window.firebase) {
        return { success: false, message: 'مكتبة Firebase لم يتم تحميلها بعد! تأكد من اتصالك بالإنترنت.' };
      }
      if (!firebaseConfig || !firebaseConfig.apiKey || !firebaseConfig.projectId) {
        return { success: false, message: 'يرجى إدخال apiKey و projectId على الأقل.' };
      }

      const testAppName = 'testApp_' + Date.now();
      let testApp = null;
      try {
        testApp = window.firebase.initializeApp(firebaseConfig, testAppName);
        const testDb = testApp.firestore();
        await testDb.collection(COLLECTION_NAME).limit(1).get();
        await testApp.delete();
        return { success: true, message: 'تم الاتصال بقاعدة بيانات Firebase Firestore بنجاح! 🔥' };
      } catch (err) {
        if (testApp) { try { await testApp.delete(); } catch (_) {} }
        let msg = err.message || 'فشل الاتصال';
        if (msg.includes('permission-denied') || msg.includes('Missing or insufficient permissions')) {
          msg = 'صلاحيات Firestore مغلقة! يرجى فتح Rules في Firestore وتفعيل القراءة والكتابة كما في الدليل.';
        }
        return { success: false, message: 'خطأ في الاتصال: ' + msg };
      }
    },

    /**
     * Fetch all projects + custom categories from Firebase Firestore
     */
    fetchFromCloud: async function() {
      const db = getFirestore();
      if (!db) return null;

      try {
        const snapshot = await db.collection(COLLECTION_NAME).get();
        const items = [];
        snapshot.forEach(doc => {
          const data = doc.data();
          if (doc.id === META_CATEGORIES_DOC_ID || data._isMeta) {
            if (Array.isArray(data.categories)) {
              this.saveCustomCategoriesLocal(data.categories);
            }
            return;
          }
          items.push(normalizeProject({ id: doc.id, ...data }));
        });

        items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

        if (items.length > 0) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        }
        return items;
      } catch (err) {
        console.error('Firestore fetch error:', err);
        return null;
      }
    },

    /* ── PROJECTS CRUD ── */

    getAll: function() {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      } catch (_) {}

      const seeded = DEFAULT_PROJECTS.map((p, idx) => normalizeProject(p, idx));
      this.saveLocalCache(seeded);
      return seeded;
    },

    saveLocalCache: function(projects) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
      } catch (_) {}
    },

    getAllAsync: async function() {
      if (this.isCloudReady()) {
        const cloudData = await this.fetchFromCloud();
        if (cloudData && cloudData.length > 0) return cloudData;
      }
      return this.getAll();
    },

    getByCategory: function(categoryKey) {
      return this.getAll().filter(p => p.category === categoryKey);
    },

    getById: function(id) {
      return this.getAll().find(p => p.id === id) || null;
    },

    add: async function(projectData) {
      const newId = 'proj_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
      const newProject = normalizeProject({
        id: newId,
        ...projectData,
        createdAt: new Date().toISOString()
      });

      const all = this.getAll();
      all.unshift(newProject);
      this.saveLocalCache(all);

      const db = getFirestore();
      if (db) {
        await db.collection(COLLECTION_NAME).doc(newId).set(newProject);
      }

      return newProject;
    },

    update: async function(id, updatedFields) {
      const all = this.getAll();
      const index = all.findIndex(p => p.id === id);
      if (index === -1) return false;

      const updated = {
        ...all[index],
        ...updatedFields,
        updatedAt: new Date().toISOString()
      };
      all[index] = updated;
      this.saveLocalCache(all);

      const db = getFirestore();
      if (db) {
        await db.collection(COLLECTION_NAME).doc(id).set(updated, { merge: true });
      }

      return updated;
    },

    delete: async function(id) {
      const all = this.getAll();
      const filtered = all.filter(p => p.id !== id);
      this.saveLocalCache(filtered);

      const db = getFirestore();
      if (db) {
        await db.collection(COLLECTION_NAME).doc(id).delete();
      }

      return true;
    },

    uploadMedia: async function(file) {
      const cfg = getCloudConfig() || {};
      const imgbbKey = (cfg.imgbbApiKey || (window.CLOUD_CONFIG && window.CLOUD_CONFIG.imgbbApiKey) || '').trim();

      if (imgbbKey && file.type.startsWith('image/')) {
        try {
          const formData = new FormData();
          formData.append('image', file);

          const res = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(imgbbKey)}`, {
            method: 'POST',
            body: formData
          });
          const json = await res.json();

          if (json && json.success && json.data && json.data.url) {
            return {
              url: json.data.url,
              isCloud: true,
              message: 'تم رفع الصورة بنجاح على ImgBB وتوليد رابط دائم للجميع! ☁️'
            };
          } else {
            throw new Error((json && json.error && json.error.message) || 'ImgBB upload failed');
          }
        } catch (err) {
          console.error('ImgBB upload error:', err);
          return {
            url: '',
            isCloud: false,
            error: 'فشل الرفع على ImgBB: ' + err.message
          };
        }
      }

      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const sizeKB = Math.round((e.target.result.length * 3) / 4 / 1024);
          resolve({
            url: e.target.result,
            isCloud: false,
            warning: sizeKB > 750 ? 'تنبيه: حجم الصورة كبير على Firestore. يُنصح بإضافة مفتاح ImgBB المجاني في إعدادات السحابة!' : '',
            message: 'تم تحميل الصورة بنجاح'
          });
        };
        reader.readAsDataURL(file);
      });
    },

    seedCloudWithDefaults: async function() {
      const db = getFirestore();
      if (!db) {
        return { success: false, message: 'يرجى ربط Firebase Firestore أولاً!' };
      }

      try {
        const baseTime = Date.now();
        const items = DEFAULT_PROJECTS.map((p, idx) => normalizeProject({
          ...p,
          createdAt: new Date(baseTime - idx * 1000).toISOString()
        }));

        const batch = db.batch();
        items.forEach(item => {
          const docRef = db.collection(COLLECTION_NAME).doc(item.id);
          batch.set(docRef, item, { merge: true });
        });

        // Also sync any custom categories
        const customCats = this.getCustomCategories();
        if (customCats.length > 0) {
          batch.set(db.collection(COLLECTION_NAME).doc(META_CATEGORIES_DOC_ID), {
            _isMeta: true,
            categories: customCats,
            updatedAt: new Date().toISOString()
          });
        }

        await batch.commit();
        await this.fetchFromCloud();

        return {
          success: true,
          count: items.length,
          message: `تم رفع وترحيل جميع مشاريعك الـ ${items.length} إلى Firebase Firestore بنجاح! 🔥`
        };
      } catch (err) {
        console.error('Firestore seeding error:', err);
        return { success: false, message: 'حدث خطأ أثناء رفع المشاريع: ' + err.message };
      }
    },

    resetToDefault: async function() {
      const seeded = DEFAULT_PROJECTS.map((p, idx) => normalizeProject(p, idx));
      this.saveLocalCache(seeded);
      if (this.isCloudReady()) {
        await this.seedCloudWithDefaults();
      }
      return seeded;
    },

    exportJSON: function() {
      return JSON.stringify(this.getAll(), null, 2);
    },

    importJSON: async function(jsonString) {
      try {
        const parsed = JSON.parse(jsonString);
        if (!Array.isArray(parsed)) throw new Error('Data must be an array.');
        const normalized = parsed.map((p, idx) => normalizeProject(p, idx));
        this.saveLocalCache(normalized);

        const db = getFirestore();
        if (db) {
          const batchSize = 400;
          for (let i = 0; i < normalized.length; i += batchSize) {
            const batch = db.batch();
            normalized.slice(i, i + batchSize).forEach(item => {
              batch.set(db.collection(COLLECTION_NAME).doc(item.id), item, { merge: true });
            });
            await batch.commit();
          }
        }
        return true;
      } catch (err) {
        console.error('Import error:', err);
        return false;
      }
    },

    auth: {
      getPassword: function() {
        return localStorage.getItem(PWD_KEY) || DEFAULT_PWD;
      },
      isLoggedIn: function() {
        return sessionStorage.getItem(AUTH_KEY) === 'true';
      },
      login: function(password) {
        const currentPwd = this.getPassword();
        if (password && password.trim() === currentPwd) {
          sessionStorage.setItem(AUTH_KEY, 'true');
          return true;
        }
        return false;
      },
      logout: function() {
        sessionStorage.removeItem(AUTH_KEY);
      },
      changePassword: function(oldPwd, newPwd) {
        const currentPwd = this.getPassword();
        if (oldPwd.trim() !== currentPwd) {
          return { success: false, message: 'كلمة المرور القديمة غير صحيحة' };
        }
        if (!newPwd || newPwd.trim().length < 4) {
          return { success: false, message: 'كلمة المرور الجديدة يجب أن تكون 4 أحرف على الأقل' };
        }
        localStorage.setItem(PWD_KEY, newPwd.trim());
        return { success: true, message: 'تم تغيير كلمة المرور بنجاح!' };
      }
    }
  };

  window.PortfolioData = PortfolioData;
})(window);
