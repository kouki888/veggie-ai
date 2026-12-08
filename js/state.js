let allMeals = [];
    let filteredMeals = [];
    let visibleLimit = 30;
    const TARGET_MENU_COUNT = 30;

    let selectedMap = new Map();
    let activeDietFilter = 'ALL';
    let activeStarFilter = 'ALL';
    let activeDrawerTab = 'list';
    let categoryTargets = new Map();

    let customerFeedbacks = [
      { id: 101, time: "2026-12-08 12:35", mealId: "0001", mealName: "香椿松子五穀飯", diet: "全素", stars: 5, comment: "香椿香氣很足但不嗆鼻，松子很脆口，初一十五必點！" },
      { id: 102, time: "2026-12-08 13:10", mealId: "0004", mealName: "三杯杏鮑菇蓋飯", diet: "全素", stars: 5, comment: "杏鮑菇非常多汁入味，九層塔香氣十足，白飯一下子就吃光了。" },
      { id: 103, time: "2026-12-07 18:45", mealId: "0081", mealName: "紅燒番茄猴頭菇湯麵", diet: "全素", stars: 5, comment: "天氣冷喝這碗湯超暖胃，猴頭菇處理得完全沒有苦味，大推！" },
      { id: 104, time: "2026-12-07 12:20", mealId: "0003", mealName: "番茄滑蛋蓋飯", diet: "蛋素", stars: 4, comment: "滑蛋很嫩，番茄酸甜開胃，如果份量再多一點點就滿分了。" },
      { id: 105, time: "2026-12-06 19:05", mealId: "0202", mealName: "韓式泡菜嫩豆腐煲", diet: "全素", stars: 5, comment: "全素泡菜很道地，冬天晚上吃一鍋超滿足！" },
      { id: 106, time: "2026-12-05 12:50", mealId: "0082", mealName: "麻醬香椿拌麵", diet: "全素", stars: 4, comment: "麻醬很濃郁，搭配小黃瓜絲很清爽。" }
    ];


    let geminiKey = "";
