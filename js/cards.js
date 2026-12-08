function getShortCategoryName(fullCat) {
      const cleaned = fullCat.replace(/^\d+\.\s*/, '').replace(/（.*?）/g, '');
      if (cleaned.startsWith('米飯')) return '米飯';
      if (cleaned.startsWith('麵食')) return '麵食';
      if (cleaned.startsWith('養生粥')) return '粥煲';
      if (cleaned.startsWith('豆腐')) return '豆製品';
      if (cleaned.startsWith('蛋奶')) return '蛋奶家常';
      if (cleaned.startsWith('快炒')) return '快炒時蔬';
      if (cleaned.startsWith('涼拌')) return '涼拌輕食';
      if (cleaned.startsWith('暖胃湯')) return '養生湯品';
      if (cleaned.startsWith('中式早餐')) return '古早點心';
      if (cleaned.startsWith('甜湯')) return '甜湯糕點';
      if (cleaned.startsWith('酥炸')) return '氣炸點心';
      return cleaned.slice(0, 4);
    }

    function getDietBadgeClass(diet) {
      if (diet === '全素') return 'bg-[#15803d] text-white';
      if (diet === '蛋素') return 'bg-[#d97706] text-white';
      if (diet === '奶素') return 'bg-[#0284c7] text-white';
      if (diet === '蛋奶素') return 'bg-[#0d9488] text-white';
      return 'bg-[#7c3aed] text-white';
    }

    function renderMealCards() {
      const grid = document.getElementById('mealCardsGrid');
      const loadMoreContainer = document.getElementById('loadMoreContainer');

      if (filteredMeals.length === 0) {
        grid.innerHTML = `
          <div class="col-span-full bg-white rounded-2xl border border-gray-200 p-12 text-center space-y-2">
            <div class="text-3xl">🥗</div>
            <h3 class="text-base font-bold text-gray-700">找不到符合條件的素食餐點</h3>
            <p class="text-xs text-gray-500">請嘗試清除搜尋關鍵字或切換其他素別／分類</p>
          </div>
        `;
        loadMoreContainer.classList.add('hidden');
        return;
      }

      const slice = filteredMeals.slice(0, visibleLimit);
      const remaining = filteredMeals.length - slice.length;

      if (remaining > 0) {
        loadMoreContainer.classList.remove('hidden');
        document.getElementById('remainingCardsCount').textContent = remaining;
      } else {
        loadMoreContainer.classList.add('hidden');
      }

      grid.innerHTML = slice.map(meal => {
        const selEntry = selectedMap.get(meal.id);
        const isSelected = Boolean(selEntry);
        const isAiPick = selEntry && selEntry.source === 'ai';
        const shortCat = getShortCategoryName(meal.category);
        const dietClass = getDietBadgeClass(meal.diet);

        const imgUrls = getMealImageCandidates(meal);
        const primaryImg = imgUrls[0];
        const fallbackAttr = imgUrls.slice(1).join('|');

        const cardBorderClass = isSelected
          ? 'border-2 border-[#245e3b] bg-[#f9fcfa] shadow-md'
          : 'border border-[#d5e3da] bg-white hover:border-[#8bb59a] hover:shadow-md';

        const joinBtnClass = isSelected
          ? 'bg-[#15803d] text-white shadow-inner'
          : 'bg-[#245e3b] hover:bg-[#1a472c] text-white shadow-sm';

        return `
          <article class="rounded-2xl overflow-hidden transition-all duration-200 flex flex-col justify-between ${cardBorderClass}">
            <div>
              <!-- 成品圖預覽區（載入失敗時自動隱藏） -->
              <div data-img-wrapper class="relative w-full aspect-[16/10] bg-[#eef3ef] overflow-hidden border-b border-[#e5ede7]">
                <img
                  src="${primaryImg}"
                  data-fallbacks="${fallbackAttr}"
                  alt="${meal.name}"
                  loading="lazy"
                  onerror="handleDishImgError(this)"
                  class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <span class="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-black/55 text-white backdrop-blur-xs">
                  #${meal.id}
                </span>
              </div>

              <div class="p-5 pb-0">
                <!-- Row 1: Diet Pill + Category Pill + ID -->
                <div class="flex items-center justify-between gap-2 mb-3">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="px-2.5 py-0.5 rounded-md text-xs font-bold tracking-wide ${dietClass}">${meal.diet}</span>
                    <span class="px-2.5 py-0.5 rounded-md text-xs font-medium bg-[#f3f2ee] text-[#4b5563]">${shortCat}</span>
                    ${isAiPick ? `<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">🤖 AI推薦</span>` : ''}
                  </div>
                  <span class="text-xs font-mono text-gray-400">#${meal.id}</span>
                </div>

                <!-- Row 2: Dish Title -->
                <h3 class="text-lg font-bold text-[#111827] mb-2.5 leading-snug">${meal.name}</h3>

                <!-- Row 3: Nutrition & Calories Sage Banner -->
                <div class="bg-[#eef5f0] text-[#2d4a36] px-3.5 py-2 rounded-xl text-xs font-medium mb-3">
                  ${meal.nutrition}
                </div>

                <!-- Row 4: Ingredients -->
                <p class="text-xs text-gray-600 leading-relaxed mb-3.5 line-clamp-2">
                  <span class="text-gray-400 font-medium">食材：</span>${meal.ingredients}
                </p>

                <!-- Row 5: Weather & Holiday Context Badges -->
                <div class="flex flex-wrap items-center gap-2 mb-4">
                  <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f0f7ff] border border-[#cfe5fc] text-[#1e5b94] text-[11px] font-medium">
                    <span>🌤️</span>
                    <span>${meal.weather} (${meal.season})</span>
                  </span>
                  <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#fdf8ed] border border-[#f5e3b8] text-[#9a6715] text-[11px] font-medium">
                    <span>🏷️</span>
                    <span>${meal.holiday}</span>
                  </span>
                </div>

                ${isAiPick && selEntry.reason ? `
                  <div class="mb-3 px-2.5 py-1.5 rounded-lg bg-emerald-50/90 border border-emerald-200/80 text-[11px] text-emerald-900">
                    <strong>推薦理由：</strong>${selEntry.reason}
                  </div>
                ` : ''}
              </div>
            </div>

            <!-- Row 6: Footer Divider + Cost & Action Buttons -->
            <div class="px-5 pb-5 pt-3.5 border-t border-gray-100 flex items-end justify-between gap-2">
              <div>
                <div class="text-[11px] text-gray-400 mb-0.5">預估單份成本</div>
                <div class="flex items-baseline gap-1">
                  <span class="text-sm font-extrabold text-gray-900">NT$</span>
                  <span class="text-xl font-extrabold text-[#b45309]">${meal.avgCost}</span>
                  <span class="text-xs text-gray-400">($${meal.minCost}~${meal.maxCost})</span>
                </div>
              </div>

              <div class="flex items-center gap-2">
                <button
                  onclick="openRecipeModal('${meal.id}')"
                  class="px-3.5 py-2 rounded-full bg-[#f3f2ee] hover:bg-[#e7e5de] text-[#374151] text-xs font-semibold transition cursor-pointer"
                >
                  做法食材
                </button>
                <button
                  onclick="toggleMealSelection('${meal.id}')"
                  class="px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${joinBtnClass}"
                >
                  ${isSelected ? '✓ 已加入' : '+ 加入'}
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');
    }
