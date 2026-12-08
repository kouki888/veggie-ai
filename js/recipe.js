function openRecipeModal(mealId) {
      const meal = allMeals.find(m => m.id === mealId);
      if (!meal) return;

      document.getElementById('modalDietBadge').textContent = meal.diet;
      document.getElementById('modalDietBadge').className = `px-2.5 py-0.5 rounded-md text-xs font-bold ${getDietBadgeClass(meal.diet)}`;
      document.getElementById('modalCatBadge').textContent = getShortCategoryName(meal.category);
      document.getElementById('modalIdText').textContent = `#${meal.id}`;
      document.getElementById('modalTitle').textContent = meal.name;
      document.getElementById('modalNutrition').textContent = meal.nutrition;
      document.getElementById('modalIngredients').textContent = meal.ingredients;
      document.getElementById('modalSteps').textContent = meal.steps;
      document.getElementById('modalWeatherTag').textContent = `🌤️ ${meal.weather} (${meal.season})`;
      document.getElementById('modalHolidayTag').textContent = `🏷️ ${meal.holiday}`;
      document.getElementById('modalAvgCost').textContent = meal.avgCost;
      document.getElementById('modalCostRange').textContent = `($${meal.minCost}~${meal.maxCost})`;

      // 載入彈窗成品圖
      const imgWrap = document.getElementById('modalImageWrap');
      const imgEl = document.getElementById('modalDishImg');
      const candidates = getMealImageCandidates(meal);
      imgWrap.classList.remove('hidden');
      imgEl.alt = meal.name;
      imgEl.dataset.fallbacks = candidates.slice(1).join('|');
      imgEl.onerror = function() { handleDishImgError(this); };
      imgEl.src = candidates[0];

      const btn = document.getElementById('modalSelectBtn');
      const isSelected = selectedMap.has(meal.id);
      btn.textContent = isSelected ? '✓ 已在菜單中（點擊移除）' : '+ 加入今日菜單';
      btn.onclick = () => {
        toggleMealSelection(meal.id);
        toggleRecipeModal(false);
      };

      toggleRecipeModal(true);
    }

    function toggleRecipeModal(show) {
      document.getElementById('recipeModal').classList.toggle('hidden', !show);
    }

    function closeRecipeModal(e) {
      if (e.target.id === 'recipeModal') toggleRecipeModal(false);
    }
