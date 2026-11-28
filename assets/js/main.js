const translations = {
  en: {
    nav_home: "Home",
    nav_articles: "Articles",
    nav_about: "About",
    nav_contact: "Contact",
    eyebrow: "SMARTPHONE TIPS · HOW-TO GUIDES",
    hero_title: "Make your phone work smarter.",
    hero_text: "Clear, practical tutorials for iPhone, Android, Samsung One UI and Xiaomi HyperOS.",
    explore: "Explore tutorials ↗",
    fresh: "FRESH FROM THE BLOG",
    latest: "Latest tutorials",
    all_articles: "All articles ↗",
    newsletter_title: "One useful tip at a time.",
    newsletter_text: "Explore practical guides and get more from the devices you already own.",
    youtube_cta: "Visit our YouTube ↗",
    footer_desc: "Practical smartphone tutorials, tips and technology guides.",
    footer_explore: "Explore",
    footer_info: "Information",
    footer_note: "Independent technology tips and tutorials.",
    privacy: "Privacy policy",
    read_more: "Read tutorial ↗",
    all_heading: "All tutorials",
    all_intro: "Browse practical guides for your favorite devices.",
    category_intro: "Guides, tips and how-tos in this topic.",
    search_heading: "Search tutorials",
    share_article: "Found this useful? Share it.",
    more_topics: "More topics",
    video_guides: "Video guides",
    video_guides_text: "Prefer watching? Explore our step-by-step videos.",
    about_eyebrow: "ABOUT THIS SITE",
    about_title: "Technology should be easier to understand.",
    about_lead: "iOS & Android Tips shares practical, step-by-step guides that help people get more from their smartphones.",
    about_h1: "What we cover",
    about_p1: "We publish tutorials about iPhone and iOS, Samsung One UI, Xiaomi HyperOS, Android apps, device customization and useful mobile features.",
    about_h2: "Our approach",
    about_p2: "Our goal is to make each guide clear, useful and based on hands-on testing or reliable documentation. Device compatibility and software versions should be stated whenever they matter.",
    about_h3: "Videos and articles",
    about_p3: "Some articles include an embedded YouTube video alongside written instructions, screenshots and additional notes. The written article should provide useful context beyond the video itself.",
    about_disclaimer: "This is an independent technology tips website and is not affiliated with Apple, Google, Samsung or Xiaomi."
  },
  vi: {
    nav_home: "Trang chủ",
    nav_articles: "Bài viết",
    nav_about: "Giới thiệu",
    nav_contact: "Liên hệ",
    eyebrow: "MẸO ĐIỆN THOẠI · HƯỚNG DẪN",
    hero_title: "Sử dụng điện thoại thông minh hơn.",
    hero_text: "Hướng dẫn thiết thực cho iPhone, Android, Samsung One UI và Xiaomi HyperOS.",
    explore: "Khám phá thủ thuật ↗",
    fresh: "BÀI VIẾT MỚI",
    latest: "Hướng dẫn mới nhất",
    all_articles: "Tất cả bài viết ↗",
    newsletter_title: "Mỗi ngày một mẹo hữu ích.",
    newsletter_text: "Khám phá hướng dẫn giúp bạn tận dụng tốt hơn thiết bị đang sử dụng.",
    youtube_cta: "Xem kênh YouTube ↗",
    footer_desc: "Thủ thuật điện thoại, hướng dẫn và kiến thức công nghệ thiết thực.",
    footer_explore: "Khám phá",
    footer_info: "Thông tin",
    footer_note: "Website chia sẻ mẹo và hướng dẫn công nghệ độc lập.",
    privacy: "Chính sách quyền riêng tư",
    read_more: "Đọc hướng dẫn ↗",
    all_heading: "Tất cả hướng dẫn",
    all_intro: "Khám phá các hướng dẫn dành cho thiết bị của bạn.",
    category_intro: "Thủ thuật và hướng dẫn thuộc chủ đề này.",
    search_heading: "Tìm kiếm hướng dẫn",
    share_article: "Thấy hữu ích? Hãy chia sẻ.",
    more_topics: "Chủ đề khác",
    video_guides: "Video hướng dẫn",
    video_guides_text: "Bạn thích xem video? Khám phá các hướng dẫn từng bước.",
    about_eyebrow: "GIỚI THIỆU TRANG WEB",
    about_title: "Công nghệ nên dễ hiểu hơn.",
    about_lead: "iOS & Android Tips chia sẻ các hướng dẫn từng bước, thiết thực giúp bạn khai thác smartphone hiệu quả hơn.",
    about_h1: "Chủ đề chúng tôi chia sẻ",
    about_p1: "Chúng tôi đăng tải hướng dẫn về iPhone và iOS, Samsung One UI, Xiaomi HyperOS, ứng dụng Android, tùy biến thiết bị và các tính năng di động hữu ích.",
    about_h2: "Cách tiếp cận của chúng tôi",
    about_p2: "Mục tiêu của chúng tôi là làm cho mỗi bài hướng dẫn rõ ràng, dễ áp dụng, dựa trên trải nghiệm thực tế hoặc tài liệu đáng tin cậy. Khả năng tương thích thiết bị và phiên bản phần mềm sẽ được nêu rõ khi cần thiết.",
    about_h3: "Video và bài viết",
    about_p3: "Một số bài viết có kèm video YouTube nhúng bên cạnh hướng dẫn chữ, ảnh chụp màn hình và ghi chú bổ sung. Bài viết sẽ cung cấp thêm ngữ cảnh hữu ích ngoài nội dung video.",
    about_disclaimer: "Đây là website chia sẻ mẹo công nghệ độc lập và không liên kết với Apple, Google, Samsung hay Xiaomi."
  }
};

function setLanguage(lang) {
  const dict = translations[lang] || translations.en;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  const toggle = document.getElementById("language-toggle");
  if (toggle) toggle.textContent = lang === "en" ? "VI" : "EN";
  try {
    localStorage.setItem("site-language", lang);
  } catch (e) {}
}

document.addEventListener("DOMContentLoaded", () => {
  let lang = "en";
  try {
    lang = localStorage.getItem("site-language") || "en";
  } catch (e) {}
  setLanguage(lang);

  document.getElementById("language-toggle")?.addEventListener("click", () => {
    setLanguage(document.documentElement.lang === "en" ? "vi" : "en");
  });

  const menu = document.querySelector(".menu-toggle"), nav = document.querySelector(".main-nav");
  menu?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });

  document.getElementById("search-open")?.addEventListener("click", () => {
    const p = document.getElementById("search-panel");
    p.hidden = !p.hidden;
    if (!p.hidden) p.querySelector("input").focus();
  });

  document.getElementById("copy-link")?.addEventListener("click", async e => {
    try {
      await navigator.clipboard.writeText(location.href);
      e.currentTarget.textContent = "Link copied!";
    } catch (err) {
      e.currentTarget.textContent = "Copy unavailable";
    }
  });
});
