function toggleDrawer(open) {
      const overlay = document.getElementById('selectedDrawerOverlay');
      const drawer = document.getElementById('selectedDrawer');
      if (open) {
        renderDrawerContent();
        overlay.classList.remove('hidden');
        requestAnimationFrame(() => drawer.classList.remove('translate-x-full'));
      } else {
        drawer.classList.add('translate-x-full');
        setTimeout(() => overlay.classList.add('hidden'), 280);
      }
    }

    function switchDrawerTab(tab) {
      activeDrawerTab = tab;
      const listBtn = document.getElementById('dtab-list');
      const prepBtn = document.getElementById('dtab-prep');
      const listBody = document.getElementById('drawerBodyList');
      const prepBody = document.getElementById('drawerBodyPrep');

      if (tab === 'list') {
        listBtn.className = 'pb-2.5 text-xs font-bold border-b-2 border-[#245e3b] text-[#245e3b]';
        prepBtn.className = 'pb-2.5 text-xs font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-800';
        listBody.classList.remove('hidden');
        prepBody.classList.add('hidden');
      } else {
        prepBtn.className = 'pb-2.5 text-xs font-bold border-b-2 border-[#245e3b] text-[#245e3b]';
        listBtn.className = 'pb-2.5 text-xs font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-800';
        prepBody.classList.remove('hidden');
        listBody.classList.add('hidden');
      }
    }

    function renderDrawerContent() {
      const count = selectedMap.size;
      document.getElementById('drawerCount').textContent = count;

      let totalCost = 0;
      const items = Array.from(selectedMap.values());
      items.forEach(i => totalCost += i.meal.avgCost);
      document.getElementById('drawerAvgCost').textContent = count > 0 ? (totalCost / count).toFixed(1) : '0';

      const listBody = document.getElementById('drawerBodyList');
      if (items.length === 0) {
        listBody.innerHTML = `
          <div class="text-center py-12 text-gray-400 space-y-2">
            <div class="text-3xl">🍱</div>
            <p class="text-sm font-medium">尚未加入任何餐點</p>
            <p class="text-xs">請在主畫面點擊「+ 加入」或使用「AI 智慧補滿」</p>
          </div>
        `;
      } else {
        listBody.innerHTML = items.map((entry, idx) => {
          const m = entry.meal;
          const imgUrls = getMealImageCandidates(m);
          const badge = entry.source === 'human'
            ? `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">👤 人工挑選</span>`
            : `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">🤖 AI 推薦</span>`;

          return `
            <div class="p-3 rounded-xl border border-gray-200 bg-white flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div data-img-wrapper class="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
                  <img
                    src="${imgUrls[0]}"
                    data-fallbacks="${imgUrls.slice(1).join('|')}"
                    alt="${m.name}"
                    onerror="handleDishImgError(this)"
                    class="w-full h-full object-cover"
                  />
                </div>
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5 mb-1">
                    <span class="text-xs font-mono text-gray-400">${idx + 1}.</span>
                    ${badge}
                    <span class="text-[11px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">${m.diet}</span>
                  </div>
                  <div class="text-sm font-bold text-gray-900 truncate">${m.name}</div>
                  <div class="text-[11px] text-gray-500 truncate mt-0.5">
                    成本 NT$${m.avgCost} ${entry.reason ? `· ${entry.reason}` : ''}
                  </div>
                </div>
              </div>
              <button onclick="toggleMealSelection('${m.id}')" class="shrink-0 px-2.5 py-1.5 rounded-lg text-xs text-red-600 hover:bg-red-50 font-medium">
                移除
              </button>
            </div>
          `;
        }).join('');
      }

      const freqMap = new Map();
      items.forEach(({ meal }) => {
        getCoreIngredientTokens(meal.ingredients).forEach(tok => {
          if (!freqMap.has(tok)) freqMap.set(tok, []);
          freqMap.get(tok).push(meal.name);
        });
      });

      const sortedIngredients = Array.from(freqMap.entries())
        .sort((a, b) => b[1].length - a[1].length);

      const prepContainer = document.getElementById('sharedIngredientsList');
      if (sortedIngredients.length === 0) {
        prepContainer.innerHTML = `<p class="text-xs text-gray-400 text-center py-6">加入餐點後將自動統計共同備料食材</p>`;
      } else {
        prepContainer.innerHTML = sortedIngredients.map(([ing, dishes]) => {
          const isShared = dishes.length >= 2;
          return `
            <div class="p-3 rounded-xl border ${isShared ? 'border-emerald-200 bg-emerald-50/50' : 'border-gray-100 bg-white'}">
              <div class="flex items-center justify-between mb-1">
                <span class="text-sm font-bold text-gray-800">${ing}</span>
                <span class="px-2 py-0.5 rounded-full text-xs font-bold ${isShared ? 'bg-[#245e3b] text-white' : 'bg-gray-100 text-gray-600'}">
                  共用 ${dishes.length} 道
                </span>
              </div>
              <p class="text-[11px] text-gray-500 leading-relaxed">${dishes.join('、')}</p>
            </div>
          `;
        }).join('');
      }
    }

    function exportSelectedCsv() {
      if (selectedMap.size === 0) {
        showToast('請先挑選至少一道餐點再匯出！', 'error');
        return;
      }
      const rows = [['順序', '挑選來源', '編號', '餐點分類', '餐點名稱', '素別', '平均預估成本(NT$)', '所需食材（單人份）', 'AI推薦理由']];
      let idx = 1;
      selectedMap.forEach(({ meal, source, reason }) => {
        rows.push([
          idx++,
          source === 'human' ? '人工挑選' : 'AI智慧推薦',
          meal.id,
          meal.category,
          meal.name,
          meal.diet,
          meal.avgCost,
          meal.ingredients,
          reason || ''
        ]);
      });

      const csvContent = '\uFEFF' + Papa.unparse(rows);
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `素食智慧菜單_${selectedMap.size}道_${new Date().toISOString().slice(0,10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('已成功匯出今日菜單 CSV 檔案！', 'success');
    }
