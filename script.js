// ===== 1. 暗色模式切换 =====
const themeBtn = document.getElementById("theme-toggle");

// 页面加载时恢复上次的选择
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

function updateThemeBtn() {
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "☀️ 亮色" : "🌙 暗色";
}
updateThemeBtn();

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  updateThemeBtn();
});

// ===== 2. 项目筛选 =====
const filterBtns = document.querySelectorAll(".filters button");
const projects = document.querySelectorAll(".project");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // 高亮当前按钮
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const tag = btn.dataset.filter;
    projects.forEach((p) => {
      const tags = p.dataset.tags || "";
      const show = tag === "all" || tags.includes(tag);
      p.style.display = show ? "" : "none";
    });
  });
});