function countCategory(category) {
  return [...selectedMap.values()].filter(v => v.meal.category === category).length;
}
function initializeCategoryQuotas(categories) {
  const previous = categoryQuotas;
  categoryQuotas = new Map(categories.map((cat,i) => [cat, previous.get(cat) ?? (Math.floor(30/categories.length)+(i<30%categories.length?1:0))]));
  const grid = document.getElementById('categoryQuotaGrid');
  grid.replaceChildren();
  for (const [cat, quota] of categoryQuotas) {
    const label = document.createElement('label');
    label.className = 'flex items-center justify-between gap-2 border rounded-lg p-2 text-xs';
    const name = document.createElement('span'); name.textContent = cat;
    const input = document.createElement('input'); input.type='number'; input.min='0'; input.max=String(allMeals.filter(m=>m.category===cat).length); input.step='1'; input.value=String(Math.min(quota,Number(input.max))); categoryQuotas.set(cat,Number(input.value));
    input.className='w-16 border rounded p-1 text-center'; input.setAttribute('aria-label',cat+'目標道數');
    const status=document.createElement('span'); status.className='text-gray-500 whitespace-nowrap';
    input.addEventListener('change',()=>{
      const n=input.valueAsNumber;
      if (!Number.isInteger(n)||n<countCategory(cat)||n>Number(input.max)) {input.value=String(categoryQuotas.get(cat));showToast('請輸入有效道數，且不可低於已選數量。','error');return;}
      categoryQuotas.set(cat,n); updateSelectionStats(); renderMealCards(); renderDrawerContent();
    });
    label.append(name,input,status); grid.append(label);
  }
}
function refreshQuotaStats() {
  TARGET_MENU_COUNT=[...categoryQuotas.values()].reduce((a,b)=>a+b,0);
  document.querySelectorAll('[data-menu-target]').forEach(el=>el.textContent=TARGET_MENU_COUNT);
  const rows=document.getElementById('categoryQuotaGrid').children;
  [...categoryQuotas].forEach(([cat,n],i)=>{rows[i].lastElementChild.textContent=`已選 ${countCategory(cat)}/${n}`;});
  document.getElementById('quotaSummary').textContent=`總目標：${TARGET_MENU_COUNT} 道｜已選：${selectedMap.size} 道`;
}

function toggleMealSelection(mealId) {
      const meal = allMeals.find(m => m.id === mealId);
      if (!meal) return;

      if (selectedMap.has(mealId)) {
        selectedMap.delete(mealId);
        showToast(`已移除「${meal.name}」`, 'info');
      } else {
        if (countCategory(meal.category) >= (categoryQuotas.get(meal.category) ?? 0)) {
          showToast('此分類已達設定道數，請調整目標或移除菜色。','error'); return;
        }
        if (selectedMap.size >= TARGET_MENU_COUNT) {
          showToast(`已達上限 ${TARGET_MENU_COUNT} 道餐點！請先移除部分餐點再加入。`, 'error');
          return;
        }
        selectedMap.set(mealId, { meal, source: 'human' });
        showToast(`已手動加入「${meal.name}」(${selectedMap.size}/${TARGET_MENU_COUNT})`, 'success');
      }

      updateSelectionStats();
      renderMealCards();
      renderDrawerContent();
    }

    function clearAllSelections() {
      if (selectedMap.size === 0) return;
      selectedMap.clear();
      updateSelectionStats();
      renderMealCards();
      renderDrawerContent();
      showToast('已清空所有已選餐點，可重新挑選！', 'info');
    }

    function getCoreIngredientTokens(ingredientsStr) {
      const cleaned = ingredientsStr
        .replace(/\(.*?\)/g, '')
        .replace(/\d+(\.\d+)?\s*(g|ml|顆|片|塊|張|朵|支|份|碗)/gi, '')
        .replace(/[0-9]/g, '');
      return cleaned
        .split(/[、,，\s\/]+/)
        .map(s => s.trim())
        .filter(s => s.length >= 2 && !['白米', '植物油', '清水', '開水'].includes(s));
    }

    function getMealStarBoostMap() {
      const map = new Map();
      customerFeedbacks.forEach(fb => {
        if (!map.has(fb.mealId)) map.set(fb.mealId, []);
        map.get(fb.mealId).push(fb.stars);
      });
      const avgMap = new Map();
      map.forEach((arr, id) => {
        const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
        avgMap.set(id, avg);
      });
      return avgMap;
    }

    async function runAiAutoFill() {
      const currentCount = selectedMap.size;
      const needed = TARGET_MENU_COUNT - currentCount;

      if (needed <= 0) {
        showToast('已達設定目標，請調整各類道數或移除菜色。', 'info');
        return;
      }

      const btn = document.getElementById('aiFillBtn');
      btn.disabled = true;
      btn.innerHTML = `<span>⏳ AI 正在分析成本、備料、天氣與節慶...</span>`;

      const costPref = document.getElementById('aiCostPref').value;
      const prepPref = document.getElementById('aiPrepPref').value;
      const weatherPref = document.getElementById('aiWeatherPref').value;
      const holidayPref = document.getElementById('aiHolidayPref').value;

      const existingIngredientCounts = new Map();
      const categoryCounts = new Map();
      selectedMap.forEach(({ meal }) => {
        categoryCounts.set(meal.category, (categoryCounts.get(meal.category) || 0) + 1);
        getCoreIngredientTokens(meal.ingredients).forEach(tok => {
          existingIngredientCounts.set(tok, (existingIngredientCounts.get(tok) || 0) + 1);
        });
      });

      const starMap = getMealStarBoostMap();

      let candidates = allMeals.filter(m => !selectedMap.has(m.id));
      if (activeDietFilter !== 'ALL') {
        const dietFiltered = candidates.filter(m => m.diet === activeDietFilter);
        candidates = dietFiltered;
      }

      const scored = candidates.map(meal => {
        let score = 50;
        const reasons = [];

        if (costPref === 'low') {
          if (meal.avgCost <= 22) { score += 28; reasons.push(`低成本$${meal.avgCost}`); }
          else if (meal.avgCost <= 27) { score += 16; reasons.push(`平價$${meal.avgCost}`); }
          else if (meal.avgCost >= 35) { score -= 12; }
        } else if (costPref === 'premium') {
          if (meal.avgCost >= 30) { score += 25; reasons.push('精緻主推'); }
        } else {
          if (meal.avgCost >= 18 && meal.avgCost <= 32) { score += 14; }
        }

        const tokens = getCoreIngredientTokens(meal.ingredients);
        const sharedTokens = tokens.filter(t => existingIngredientCounts.has(t));
        if (prepPref === 'shared') {
          if (sharedTokens.length > 0) {
            score += Math.min(32, sharedTokens.length * 14);
            reasons.push(`共用${sharedTokens[0]}好備料`);
          }
        } else if (prepPref === 'fast') {
          if (meal.steps.includes('快炒') || meal.steps.includes('冰鎮') || meal.steps.includes('拌勻')) {
            score += 22;
            reasons.push('快速出餐好備料');
          }
        }

        if (meal.weather.includes(weatherPref) || meal.season === '四季') {
          if (meal.weather.includes(weatherPref)) {
            score += 24;
            reasons.push(`適合${weatherPref}`);
          } else {
            score += 8;
          }
        }

        if (holidayPref !== '不限') {
          if (meal.holiday.includes(holidayPref)) {
            score += 26;
            reasons.push(`符合${holidayPref}`);
          }
        }

        const avgStar = starMap.get(meal.id);
        if (avgStar && avgStar >= 4.5) {
          score += 22;
          reasons.push(`顧客${avgStar.toFixed(1)}★高評分`);
        }

        score += Math.random() * 6;

        return { meal, score, reasons, tokens };
      });

      scored.sort((a, b) => b.score - a.score);

      let picked = 0;
      for (let i = 0; i < scored.length && picked < needed; i++) {
        const item = scored[i];
        const catCount = categoryCounts.get(item.meal.category) || 0;
        if (catCount >= (categoryQuotas.get(item.meal.category) ?? 0)) continue;

        categoryCounts.set(item.meal.category, catCount + 1);
        item.tokens.forEach(tok => {
          existingIngredientCounts.set(tok, (existingIngredientCounts.get(tok) || 0) + 1);
        });

        const reasonText = item.reasons.length > 0
          ? item.reasons.slice(0, 3).join('・')
          : '營養均衡搭配・好備料';

        selectedMap.set(item.meal.id, {
          meal: item.meal,
          source: 'ai',
          reason: reasonText
        });
        picked++;
      }

      const apiKey = geminiKey;
      if (apiKey) {
        try {
          await enhanceWithGeminiNote(apiKey, weatherPref, holidayPref);
        } catch (_) {}
      }

      setTimeout(() => {
        btn.disabled = false;
        updateSelectionStats();
        renderMealCards();
        renderDrawerContent();
        const gaps = [...categoryQuotas].filter(([cat,n])=>countCategory(cat)<n).map(([cat,n])=>`${cat}缺${n-countCategory(cat)}道`);
        showToast(gaps.length ? `已新增 ${picked} 道；候選不足：${gaps.join('、')}` : `✨ AI 已新增 ${picked} 道，達成 ${TARGET_MENU_COUNT} 道目標！`, gaps.length?'info':'success');
      }, 300);
    }

    async function enhanceWithGeminiNote(apiKey, weather, holiday) {
      const selectedNames = Array.from(selectedMap.values()).map(v => v.meal.name).slice(0, 15).join('、');
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
      const payload = {
        contents: [{
          parts: [{
            text: `你是台灣素食餐廳主廚顧問。今天天氣「${weather}」、檔期「${holiday}」，已選出包含：${selectedNames} 等${selectedMap.size}道素食菜單。請用一句繁體中文（30字內）給予備料與銷售亮點建議。`
          }]
        }]
      };
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      const tip = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (tip) showToast(`🤖 Gemini 主廚建議：${tip}`, 'success');
    }

    function updateSelectionStats() {
      refreshQuotaStats();
      const count = selectedMap.size;
      const remaining = Math.max(0, TARGET_MENU_COUNT - count);

      let humanCount = 0;
      let aiCount = 0;
      let totalCost = 0;

      selectedMap.forEach(entry => {
        if (entry.source === 'human') humanCount++;
        else aiCount++;
        totalCost += entry.meal.avgCost;
      });

      const avgCost = count > 0 ? (totalCost / count).toFixed(1) : '0';

      document.getElementById('navCountBadge').textContent = `${count}/${TARGET_MENU_COUNT}`;
      document.getElementById('mobileCountBadge').textContent = `${count}/${TARGET_MENU_COUNT}`;
      document.getElementById('desktopCountBadge').textContent = `${count} / ${TARGET_MENU_COUNT}`;
      document.getElementById('selectedCountBig').textContent = count;
      document.getElementById('humanPickCount').textContent = humanCount;
      document.getElementById('aiPickCount').textContent = aiCount;
      document.getElementById('avgCostBig').textContent = avgCost;
      document.getElementById('totalCostBig').textContent = Math.round(totalCost);
      const remainingEl = document.getElementById('remainingCountSpan');
      if (remainingEl) remainingEl.textContent = remaining;

      const pct = Math.min(100, TARGET_MENU_COUNT ? (count / TARGET_MENU_COUNT) * 100 : 0);
      document.getElementById('selectionProgressBar').style.width = `${pct}%`;

      const aiBtn = document.getElementById('aiFillBtn');
      if (remaining === 0) {
        aiBtn.innerHTML = `<span>🎉 已挑滿 ${TARGET_MENU_COUNT} 道餐點（可點右側查看總表）</span>`;
        aiBtn.classList.replace('bg-[#245e3b]', 'bg-emerald-700');
      } else {
        aiBtn.innerHTML = `<span>✨ AI 智慧補滿剩餘 <span id="remainingCountSpan">${remaining}</span> 道</span>`;
        aiBtn.classList.replace('bg-emerald-700', 'bg-[#245e3b]');
      }
    }
