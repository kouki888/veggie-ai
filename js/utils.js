function toggleAiKeyModal(show) {
      document.getElementById('aiKeyModal').classList.toggle('hidden', !show);
    }

    function saveGeminiKey() {
      const val = document.getElementById('geminiApiKeyInput').value.trim();
      geminiKey = val;
      toggleAiKeyModal(false);
      showToast(val ? '已儲存 Gemini API Key！' : '已切換為內建離線智慧演算法模式。', 'success');
    }

    function showToast(message, type = 'info') {
      const container = document.getElementById('toastContainer');
      const toast = document.createElement('div');
      const bg = type === 'success' ? 'bg-[#1e4d30] text-white' : type === 'error' ? 'bg-red-600 text-white' : 'bg-gray-800 text-white';
      toast.className = `${bg} px-4 py-3 rounded-xl shadow-lg text-xs font-medium flex items-center gap-2 pointer-events-auto transition-all duration-300`;
      toast.textContent = message;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
      }, 3200);
    }
