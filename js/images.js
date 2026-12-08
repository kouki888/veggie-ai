const IMAGE_PLACEHOLDER = './images/placeholder.svg';
    let dishImageManifest = new Map();
    let officialData = false;
    async function loadDishImageManifest() {
      try {
        const res = await fetch('./data/dish_images.json', {cache: 'no-cache'});
        if (!res.ok) throw new Error('HTTP '+res.status);
        const data = await res.json();
        dishImageManifest = new Map(Object.entries(data).filter(([id,path]) => /^\d+$/.test(id) && typeof path === 'string' && /^images\//.test(path)).map(([id,path]) => [Number(id),path]));
        renderMealCards(); renderDrawerContent();
      } catch (e) { console.warn('圖片對照表未載入',e); showToast('圖片對照表未載入，請執行建立工具。','error'); }
    }
    function getMealImageCandidates(meal) {
      const path = officialData && dishImageManifest.get(Number(meal.id));
      return [path ? './'+path : IMAGE_PLACEHOLDER];
    }
    function handleDishImgError(imgEl) {
      imgEl.onerror = null;
      imgEl.src = IMAGE_PLACEHOLDER;
    }
