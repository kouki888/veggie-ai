function switchTab(tabName) {
      ['picker', 'cost', 'feedback'].forEach(t => {
        document.getElementById(`view-${t}`).classList.toggle('hidden', t !== tabName);
        const btn = document.getElementById(`tab-${t}`);
        if (t === tabName) {
          btn.className = 'tab-btn active flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap bg-white text-[#1e4d30] shadow-sm';
        } else {
          btn.className = 'tab-btn flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-gray-600 hover:text-gray-900 transition-all whitespace-nowrap';
        }
      });
    }

    function connectGoogleFormPlaceholder() {
      const url = document.getElementById('googleFormUrlInput').value.trim();
      if (!url) {
        showToast('目前為「待串接 Google Forms」預留模式，已載入預設問卷樣本供分析！', 'info');
        return;
      }
      showToast('已儲存 Google Forms 連結設定！後續串接後將自動同步回覆資料。', 'success');
    }

    function jumpToFeedbackAnalysis() {
      const panel = document.getElementById('feedbackAnalyticsPanel');
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      renderFeedbackSection();
      showToast('📊 已更新並跳轉至顧客 5 星喜好度統計分析！', 'success');
    }

    function filterFeedbackStars(star) {
      activeStarFilter = star;
      document.querySelectorAll('.star-filter-btn').forEach(btn => {
        if (String(btn.dataset.star) === String(star)) {
          btn.className = 'star-filter-btn active px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#245e3b] text-white';
        } else {
          btn.className = 'star-filter-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-100 text-gray-700 hover:bg-gray-200';
        }
      });
      renderFeedbackTable();
    }

    function renderFeedbackSection() {
      const total = customerFeedbacks.length;
      document.getElementById('feedbackBadgeCount').textContent = total;
      document.getElementById('totalFeedbackCount').textContent = total;

      const avg = total > 0
        ? (customerFeedbacks.reduce((sum, f) => sum + f.stars, 0) / total).toFixed(1)
        : '0.0';
      document.getElementById('avgStarScore').textContent = avg;

      const distContainer = document.getElementById('starDistributionBars');
      let barsHtml = '';
      for (let s = 5; s >= 1; s--) {
        const count = customerFeedbacks.filter(f => f.stars === s).length;
        const pct = total > 0 ? Math.round((count / total) * 100) : 0;
        barsHtml += `
          <div class="flex items-center gap-2.5 text-xs">
            <span class="w-12 font-semibold text-gray-700 shrink-0">${s} 星 ★</span>
            <div class="flex-1 bg-gray-100 rounded-full h-2.5 overflow-hidden">
              <div class="bg-amber-400 h-2.5 rounded-full transition-all duration-300" style="width: ${pct}%"></div>
            </div>
            <span class="w-14 text-right text-gray-500">${count}筆 (${pct}%)</span>
          </div>
        `;
      }
      distContainer.innerHTML = barsHtml;

      const dishStats = new Map();
      customerFeedbacks.forEach(f => {
        if (!dishStats.has(f.mealId)) {
          dishStats.set(f.mealId, { mealId: f.mealId, mealName: f.mealName, totalStars: 0, count: 0 });
        }
        const st = dishStats.get(f.mealId);
        st.totalStars += f.stars;
        st.count += 1;
      });

      const topDishes = Array.from(dishStats.values())
        .map(d => ({ ...d, avg: d.totalStars / d.count }))
        .sort((a, b) => b.avg - a.avg || b.count - a.count)
        .slice(0, 3);

      document.getElementById('topRatedDishesList').innerHTML = topDishes.map((d, idx) => `
        <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#f8faf8] border border-gray-100">
          <div class="min-w-0">
            <div class="text-xs font-bold text-gray-800 truncate">
              <span class="text-amber-600 mr-1">#${idx + 1}</span>${d.mealName}
            </div>
            <div class="text-[11px] text-gray-500">平均 ${d.avg.toFixed(1)} ★ (${d.count} 則評價)</div>
          </div>
          <button onclick="quickAddFromFeedback('${d.mealId}')" class="shrink-0 px-2.5 py-1 rounded-lg bg-[#245e3b] hover:bg-[#1b492d] text-white text-[11px] font-semibold">
            + 加入菜單
          </button>
        </div>
      `).join('');

      renderFeedbackTable();
    }

    function renderFeedbackTable() {
      const filtered = customerFeedbacks.filter(f => {
        if (activeStarFilter === 'ALL') return true;
        if (activeStarFilter === 3) return f.stars <= 3;
        return f.stars === activeStarFilter;
      });

      const tbody = document.getElementById('feedbackTableBody');
      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="py-8 text-center text-xs text-gray-400">此星等篩選條件下尚無回饋紀錄</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered.map(f => {
        const starsVisual = '★'.repeat(f.stars) + '☆'.repeat(5 - f.stars);
        return `
          <tr class="hover:bg-[#f9fbf9] transition">
            <td class="py-3 px-3 text-xs text-gray-500 whitespace-nowrap">${f.time}</td>
            <td class="py-3 px-3 text-xs font-bold text-gray-800 whitespace-nowrap">
              <span class="font-mono text-gray-400 mr-1">#${f.mealId}</span>${f.mealName}
            </td>
            <td class="py-3 px-3 text-xs whitespace-nowrap">
              <span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-medium">${f.diet}</span>
            </td>
            <td class="py-3 px-3 text-sm text-amber-400 tracking-wider whitespace-nowrap" title="${f.stars} 星">${starsVisual}</td>
            <td class="py-3 px-3 text-xs text-gray-700 max-w-md">${f.comment}</td>
            <td class="py-3 px-3 text-right whitespace-nowrap">
              <button onclick="quickAddFromFeedback('${f.mealId}')" class="px-3 py-1.5 rounded-lg bg-[#eef5f0] hover:bg-[#245e3b] text-[#245e3b] hover:text-white text-xs font-semibold transition">
                納入今日菜單
              </button>
            </td>
          </tr>
        `;
      }).join('');
    }

    function quickAddFromFeedback(mealId) {
      const meal = allMeals.find(m => m.id === mealId);
      if (!meal) {
        showToast('目前資料庫中找不到對應編號餐點', 'error');
        return;
      }
      if (!selectedMap.has(mealId)) {
        if (selectedMap.size >= TARGET_MENU_COUNT) {
          showToast('菜單已滿 30 道，請先移除部分餐點！', 'error');
          return;
        }
        selectedMap.set(mealId, { meal, source: 'human' });
        updateSelectionStats();
        renderMealCards();
      }
      switchTab('picker');
      showToast(`已將高評價餐點「${meal.name}」加入挑餐點清單！`, 'success');
    }

    function toggleAddFeedbackModal(show) {
      document.getElementById('addFeedbackModal').classList.toggle('hidden', !show);
    }

    function submitNewFeedback() {
      const mealId = document.getElementById('fbDishSelect').value;
      const meal = allMeals.find(m => m.id === mealId) || allMeals[0];
      const diet = document.getElementById('fbDietSelect').value;
      const stars = parseInt(document.getElementById('fbStarSelect').value, 10);
      const comment = document.getElementById('fbCommentInput').value.trim() || '餐點美味新鮮，下次會再光顧！';

      const now = new Date();
      const timeStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;

      customerFeedbacks.unshift({
        id: Date.now(),
        time: timeStr,
        mealId: meal.id,
        mealName: meal.name,
        diet,
        stars,
        comment
      });

      document.getElementById('fbCommentInput').value = '';
      toggleAddFeedbackModal(false);
      renderFeedbackSection();
      showToast(`已新增「${meal.name}」${stars}星回饋並更新分析！`, 'success');
    }
