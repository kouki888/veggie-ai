function setDietFilter(diet) {
      activeDietFilter = diet;
      document.querySelectorAll('.diet-pill').forEach(btn => {
        if (btn.dataset.diet === diet) {
          btn.className = 'diet-pill active px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#15803d] text-white shadow-sm transition';
        } else {
          btn.className = 'diet-pill px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#f2f4f1] text-gray-700 hover:bg-[#e4ebe5] transition';
        }
      });
      applyFilters();
    }

    function clearSearch() {
      document.getElementById('searchInput').value = '';
      applyFilters();
    }

    function applyFilters() {
      const query = document.getElementById('searchInput').value.trim().toLowerCase();
      const category = document.getElementById('categoryFilter').value;
      const onlySelected = document.getElementById('onlySelectedToggle').checked;

      document.getElementById('clearSearchBtn').classList.toggle('hidden', query.length === 0);

      filteredMeals = allMeals.filter(m => {
        if (onlySelected && !selectedMap.has(m.id)) return false;
        if (activeDietFilter !== 'ALL' && m.diet !== activeDietFilter) return false;
        if (category !== 'ALL' && m.category !== category) return false;
        if (query) {
          const haystack = `${m.id} ${m.name} ${m.ingredients} ${m.category} ${m.holiday}`.toLowerCase();
          if (!haystack.includes(query)) return false;
        }
        return true;
      });

      visibleLimit = 30;
      document.getElementById('filteredCountText').textContent = filteredMeals.length;
      renderMealCards();
    }

    function loadMoreCards() {
      visibleLimit += 30;
      renderMealCards();
    }
