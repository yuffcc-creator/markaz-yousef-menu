window.tailwind = window.tailwind || {};
tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['Cairo', 'Segoe UI', 'Tahoma', 'Arial', 'sans-serif'] },
      colors: {
        brand: { 50:'#f0f7ff', 100:'#e0effe', 200:'#bae0fd', 500:'#0ea5e9', 600:'#0284c7', 700:'#0369a1', 800:'#0c4a6e', 900:'#0f2942' },
        wa: { 600:'#1ebe5d', 700:'#128C7E' }
      }
    }
  }
};
document.addEventListener('DOMContentLoaded', () => {
  if (typeof init === 'function') { try { init(); } catch(e) { console.error('init error:', e); } }
  if (typeof syncLiveCloud === 'function') { try { syncLiveCloud(); } catch(e) { console.error('syncLiveCloud error:', e); } }
});
