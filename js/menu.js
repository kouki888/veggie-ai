function toggleMealSelection(mealId) {
      const meal = allMeals.find(m => m.id === mealId);
      if (!meal) return;

      if (selectedMap.has(mealId)) {
        selectedMap.delete(mealId);
        showToast(`已移除「${meal.name}」`, 'info');
      } else {
        if (selectedMap.size >= TARGET_MENU_COUNT) {
          showToast(`已達上限 ${TARGET_MENU_COUNT} 道餐點！請先移除部分餐點再加入。`, 'error');
          return;
        }
        selectedMap.set(mealId, { meal, source: 'human' });
        showToast(`已手動加入「${meal.name}」(${selectedMap.size}/30)`, 'success');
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
        showToast('菜單已滿 30 道！若想讓 AI 重新推薦，請先移除部分餐點。', 'info');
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
        if (dietFiltered.length >= needed) candidates = dietFiltered;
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
        if (catCount >= 5 && scored.length - i > needed - picked) continue;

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
        showToast(`✨ AI 已智慧補滿 ${picked} 道餐點，達成 30 道完整菜單！`, 'success');
      }, 300);
    }

    async function enhanceWithGeminiNote(apiKey, weather, holiday) {
      const selectedNames = Array.from(selectedMap.values()).map(v => v.meal.name).slice(0, 15).join('、');
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
      const payload = {
        contents: [{
          parts: [{
            text: `你是台灣素食餐廳主廚顧問。今天天氣「${weather}」、檔期「${holiday}」，已選出包含：${selectedNames} 等30道素食菜單。請用一句繁體中文（30字內）給予備料與銷售亮點建議。`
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

      document.getElementById('navCountBadge').textContent = `${count}/30`;
      document.getElementById('mobileCountBadge').textContent = `${count}/30`;
      document.getElementById('desktopCountBadge').textContent = `${count} / 30`;
      document.getElementById('selectedCountBig').textContent = count;
      document.getElementById('humanPickCount').textContent = humanCount;
      document.getElementById('aiPickCount').textContent = aiCount;
      document.getElementById('avgCostBig').textContent = avgCost;
      document.getElementById('totalCostBig').textContent = Math.round(totalCost);
      document.getElementById('remainingCountSpan').textContent = remaining;

      const pct = Math.min(100, (count / TARGET_MENU_COUNT) * 100);
      document.getElementById('selectionProgressBar').style.width = `${pct}%`;

      const aiBtn = document.getElementById('aiFillBtn');
      if (remaining === 0) {
        aiBtn.innerHTML = `<span>🎉 已挑滿 30 道餐點（可點右側查看總表）</span>`;
        aiBtn.classList.replace('bg-[#245e3b]', 'bg-emerald-700');
      } else {
        aiBtn.innerHTML = `<span>✨ AI 智慧補滿剩餘 <span id="remainingCountSpan">${remaining}</span> 道</span>`;
        aiBtn.classList.replace('bg-emerald-700', 'bg-[#245e3b]');
      }
    }
