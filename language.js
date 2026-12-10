
document.addEventListener("DOMContentLoaded", () => {
  // تنظیم زبان سایت روی فارسی
  document.documentElement.lang = "fa";
  document.documentElement.dir = "rtl";

  // حذف حالت انگلیسی
  document.body.classList.remove("english-mode");

  // حذف تمام دکمه‌های تغییر زبان
  document.querySelectorAll("[data-language-button]").forEach(button => {
    button.remove();
  });

  // حذف تنظیم زبان انگلیسی ذخیره‌شده
  localStorage.removeItem("prm-language");
});
