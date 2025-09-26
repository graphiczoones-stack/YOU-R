// app.js
(() => {
  const FILE_DIRECT = "https://drive.google.com/uc?export=download&id=179QbF93vHSxGgZ8X20M15dnCZYhNVE1a";
  const downloadBtn = document.getElementById("downloadBtn");
  const driveLink = document.getElementById("driveLink");
  const progressWrap = document.getElementById("progressWrap");
  const bar = document.getElementById("bar");
  const pLabel = document.getElementById("pLabel");
  const progressNote = document.getElementById("progressNote");

  function simulateProgress(durationMs = 4000) {
    progressWrap.setAttribute("aria-hidden", "false");
    let start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      let pct = Math.min(100, Math.round((elapsed / durationMs) * 100));
      bar.style.width = pct + "%";
      pLabel.textContent = pct + "%";
      progressWrap.querySelector('.progress').setAttribute('aria-valuenow', pct);
      if (pct < 100) {
        requestAnimationFrame(tick);
      } else {
        progressNote.textContent = "تم بدء التحميل — انتظر اكتمال التنزيل في المتصفح.";
        // after a short wait, hide progress
        setTimeout(() => progressWrap.setAttribute("aria-hidden", "true"), 1500);
      }
    };
    requestAnimationFrame(tick);
  }

  downloadBtn.addEventListener("click", (e) => {
    e.preventDefault();
    // Open direct download in a new tab (user gesture)
    const win = window.open(FILE_DIRECT, "_blank", "noopener");
    if (!win) {
      // popup blocked — open preview as fallback
      alert("تعطيل النوافذ المنبثقة منع التحميل التلقائي. سنفتح صفحة Drive بدلاً من ذلك.");
      window.open(driveLink.href, "_blank", "noopener");
      return;
    }
    // show simulated progress while browser handles actual download
    simulateProgress(4000);
  });

  // also update drive link to direct download as hint (optional)
  driveLink.setAttribute("href", "https://drive.google.com/file/d/179QbF93vHSxGgZ8X20M15dnCZYhNVE1a/view?usp=sharing");
})();
