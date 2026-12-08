window.addEventListener('DOMContentLoaded', () => {
      const savedKey = geminiKey;
      document.getElementById('geminiApiKeyInput').value = savedKey;

      allMeals = [...BUILTIN_1100_MEALS];
      document.getElementById('dataSourceBadge').innerHTML =
        `<span class="w-2 h-2 rounded-full bg-emerald-500"></span> 資料庫狀態：示範資料已載入 ${allMeals.length.toLocaleString()} 道素食餐點（11大類）`;
      initializeMenuUI();
      renderFeedbackSection();

      // 同步載入外部 CSV 與 GitHub 成品圖清單
      tryBackgroundSyncExternalCsv().then(loadDishImageManifest);
    });

    async function tryBackgroundSyncExternalCsv() {
      try {
        if (window.location.protocol === 'file:') return;
        const response = await fetch('./Taiwan%20vegetarian%20meal%201100.csv');
        if (!response.ok) return;
        const buffer = await response.arrayBuffer();
        const csvText = decodeCsvBufferAuto(buffer);
        const parsed = parseTaiwanVegCsv(csvText);
        if (parsed.length >= 100) {
          officialData = true;
          selectedMap.clear();
          allMeals = parsed;
          document.getElementById('dataSourceBadge').innerHTML =
            `<span class="w-2 h-2 rounded-full bg-emerald-500"></span> 資料庫狀態：已同步外部 CSV 共 ${allMeals.length.toLocaleString()} 道素食餐點`;
          initializeMenuUI();
        }
      } catch (_) {}
    }

    function decodeCsvBufferAuto(arrayBuffer) {
      try {
        const utf8Decoder = new TextDecoder('utf-8', { fatal: true });
        return utf8Decoder.decode(arrayBuffer);
      } catch (e) {
        const big5Decoder = new TextDecoder('big5');
        return big5Decoder.decode(arrayBuffer);
      }
    }

    function handleManualCsvUpload(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        const csvText = decodeCsvBufferAuto(e.target.result);
        const parsed = parseTaiwanVegCsv(csvText);
        if (parsed.length > 0) {
          officialData = false;
          selectedMap.clear();
          allMeals = parsed;
          document.getElementById('dataSourceBadge').innerHTML =
            `<span class="w-2 h-2 rounded-full bg-emerald-500"></span> 資料庫狀態：已覆蓋匯入「${file.name}」（共 ${allMeals.length.toLocaleString()} 道餐點）`;
          initializeMenuUI();
          showToast(`成功匯入並覆蓋 ${allMeals.length.toLocaleString()} 道素食餐點資料！`, 'success');
        } else {
          showToast('CSV 格式無法辨識，請確認包含「編號、餐點名稱」等欄位。', 'error');
        }
      };
      reader.readAsArrayBuffer(file);
    }

    function parseTaiwanVegCsv(csvText) {
      const raw = Papa.parse(csvText, { skipEmptyLines: true }).data;
      if (!raw || raw.length < 2) return [];

      let headerIdx = raw.findIndex(row =>
        row.some(cell => String(cell).trim().includes('編號')) &&
        row.some(cell => String(cell).trim().includes('餐點名稱'))
      );
      if (headerIdx === -1) headerIdx = 0;

      const headers = raw[headerIdx].map(h => String(h).trim());
      const findCol = (keywords) => headers.findIndex(h => keywords.some(kw => h.includes(kw)));

      const colIdx = {
        id: findCol(['編號']),
        category: findCol(['餐點分類', '分類']),
        name: findCol(['餐點名稱', '餐名']),
        diet: findCol(['素別']),
        ingredients: findCol(['所需食材', '食材']),
        steps: findCol(['做法', '烹調']),
        nutrition: findCol(['主要成分', '熱量']),
        minCost: findCol(['最低成本']),
        maxCost: findCol(['最高成本']),
        avgCost: findCol(['平均預估成本', '平均成本']),
        weather: findCol(['適合天氣', '天氣']),
        season: findCol(['適合季節', '季節']),
        holiday: findCol(['特別假日', '節慶', '情境'])
      };

      const meals = [];
      for (let i = headerIdx + 1; i < raw.length; i++) {
        const r = raw[i];
        let id = String(r[colIdx.id] || '').trim().replace(/^#/, '');
        const name = String(r[colIdx.name] || '').trim();

        if (!id || !name || name.toLowerCase() === 'nan' || id.includes('總計') || name.includes('總計')) continue;
        if (/^\d+$/.test(id)) id = id.padStart(4, '0');

        const minCost = parseFloat(r[colIdx.minCost]) || 20;
        const maxCost = parseFloat(r[colIdx.maxCost]) || 30;
        const avgCost = parseFloat(r[colIdx.avgCost]) || Math.round((minCost + maxCost) / 2);

        meals.push({
          id,
          category: String(r[colIdx.category] || '精選素食').trim(),
          name,
          diet: String(r[colIdx.diet] || '全素').trim(),
          ingredients: String(r[colIdx.ingredients] || '時令新鮮蔬食').trim(),
          steps: String(r[colIdx.steps] || '依標準工序烹調調味即可。').trim(),
          nutrition: String(r[colIdx.nutrition] || '均衡植物營養').trim(),
          minCost,
          maxCost,
          avgCost,
          weather: String(r[colIdx.weather] || '涼爽/晴天').trim(),
          season: String(r[colIdx.season] || '四季').trim(),
          holiday: String(r[colIdx.holiday] || '養生日常').trim()
        });
      }
      return meals;
    }

    function initializeMenuUI() {
      const catSelect = document.getElementById('categoryFilter');
      const categories = [...new Set(allMeals.map(m => m.category))];
      catSelect.innerHTML = `<option value="ALL">📂 所有餐點分類 (${categories.length}大類 · 共${allMeals.length}道)</option>`;
      categories.forEach(cat => {
        const countInCat = allMeals.filter(m => m.category === cat).length;
        const opt = document.createElement('option');
        opt.value = cat;
        opt.textContent = `${cat}（${countInCat}道）`;
        catSelect.appendChild(opt);
      });

      const fbDishSelect = document.getElementById('fbDishSelect');
      fbDishSelect.innerHTML = '';
      allMeals.forEach(m => {
        const opt = document.createElement('option');
        opt.value = m.id;
        opt.textContent = `#${m.id} ${m.name} (${m.diet})`;
        fbDishSelect.appendChild(opt);
      });

      function renderCategoryQuotaInputs(categories) {
      const container = document.getElementById('categoryQuotaGrid');
      if (!container) return;

      container.innerHTML = categories.map(cat => {
        const currentTarget = categoryTargets.has(cat) ? categoryTargets.get(cat) : '';
        const selectedInCat = getSelectedCountByCategory(cat);
        const safeId = encodeURIComponent(cat);

        return `
          <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border border-gray-200 bg-[#f9fbf9]">
            <div class="min-w-0">
              <div class="text-xs font-semibold text-gray-800 truncate" title="${cat}">${cat}</div>
              <div class="text-[10px] text-gray-400">已選 <span id="cat-sel-${safeId}">${selectedInCat}</span> 道</div>
            </div>
            <input
              type="number"
              min="0"
              max="${TARGET_MENU_COUNT}"
              value="${currentTarget}"
              data-category="${cat}"
              onchange="updateCategoryTarget(this.dataset.category, this.value)"
              placeholder="不限"
              class="w-16 px-2 py-1 text-xs text-right font-bold border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#245e3b]"
            />
          </div>
        `;
      }).join('');
    }
          
      renderCategoryQuotaInputs(categories);
      applyFilters();
      updateSelectionStats();
    }
