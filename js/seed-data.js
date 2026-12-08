const CORE_SEED_MEALS = [
      { id: "0001", category: "一、米飯與炊飯蓋飯類", name: "香椿松子五穀飯", diet: "全素", ingredients: "五穀米 150g、香椿醬 15g、熟松子 10g、毛豆仁 20g、鹽 1g", steps: "五穀米煮熟拌入香椿醬與熟毛豆，盛盤撒上焙香松子。", nutrition: "膳食纖維與不飽和脂肪酸 ｜ 約 380 kcal", minCost: 22, maxCost: 30, avgCost: 26, weather: "涼爽/晴天", season: "四季", holiday: "農曆初一十五/養生日常" },
      { id: "0002", category: "一、米飯與炊飯蓋飯類", name: "古早味香菇素肉燥飯", diet: "全素", ingredients: "白米 160g、乾香菇 15g、大豆蛋白碎 30g、素蠔油 15ml、紅蔥酥(全素) 5g", steps: "香菇泡發切丁與素肉燥炒香，加醬油冰糖滷20分鐘淋在白飯上。", nutrition: "植物性蛋白質與碳水 ｜ 約 480 kcal", minCost: 22, maxCost: 30, avgCost: 26, weather: "濕冷/涼爽", season: "四季", holiday: "農曆初一十五/平日便當" },
      { id: "0003", category: "一、米飯與炊飯蓋飯類", name: "番茄滑蛋蓋飯", diet: "蛋素", ingredients: "白米 160g、牛番茄 100g、雞蛋 2顆、番茄醬 10g、太白粉 3g", steps: "番茄炒出茄紅素加水煮滾，勾薄芡後淋入蛋液關火余溫滑熟。", nutrition: "茄紅素與優質蛋蛋白 ｜ 約 460 kcal", minCost: 25, maxCost: 33, avgCost: 29, weather: "涼爽/晴天", season: "四季", holiday: "平日便當/學生餐" },
      { id: "0004", category: "一、米飯與炊飯蓋飯類", name: "三杯杏鮑菇蓋飯", diet: "全素", ingredients: "白米 160g、杏鮑菇 120g、九層塔 10g、老薑 10g、麻油 10ml、醬油膏 15ml", steps: "麻油煸香薑片，下滾刀杏鮑菇煎至金黃，加醬油糖收汁放九層塔。", nutrition: "多醣體與高膳食纖維 ｜ 約 470 kcal", minCost: 28, maxCost: 38, avgCost: 33, weather: "涼爽/濕冷", season: "秋冬", holiday: "平日便當/聚餐" },
      { id: "0005", category: "一、米飯與炊飯蓋飯類", name: "南瓜栗子野菇炊飯", diet: "全素", ingredients: "白米 150g、栗子南瓜 80g、熟栗子 30g、鴻喜菇 40g、昆布醬油 15ml", steps: "生米與南瓜塊、鴻喜菇、栗子及昆布醬油一同放入電鍋炊熟拌勻。", nutrition: "β-胡蘿蔔素與複合碳水 ｜ 約 430 kcal", minCost: 28, maxCost: 36, avgCost: 32, weather: "涼爽/微涼", season: "秋冬", holiday: "立冬進補/養生日常" },
      { id: "0006", category: "一、米飯與炊飯蓋飯類", name: "塔香打拋素肉飯", diet: "全素", ingredients: "白米 160g、新豬肉/素絞肉 60g、小番茄 40g、九層塔 15g、檸檬汁 10ml", steps: "素絞肉炒乾水分，加小番茄、醬油、糖與辣椒末拌炒，起鍋前加九層塔與檸檬汁。", nutrition: "高蛋白低脂風味餐 ｜ 約 490 kcal", minCost: 30, maxCost: 40, avgCost: 35, weather: "炎熱/晴天", season: "春夏", holiday: "夏日開胃/平日便當" },
      { id: "0007", category: "一、米飯與炊飯蓋飯類", name: "麻油猴頭菇養生飯", diet: "全素", ingredients: "五穀米 150g、猴頭菇 80g、黑麻油 15ml、老薑 15g、枸杞 5g", steps: "黑麻油小火煸乾薑片，放入猴頭菇與米酒水焖煮入味，配五穀飯。", nutrition: "滋補暖身多醣體 ｜ 約 510 kcal", minCost: 38, maxCost: 50, avgCost: 44, weather: "濕冷/寒流", season: "冬季", holiday: "立冬進補/春節圍爐" },
      { id: "0008", category: "一、米飯與炊飯蓋飯類", name: "金瓜米粉雙拼飯", diet: "全素", ingredients: "白米 100g、純米米粉 50g、南瓜 70g、乾香菇 10g、高麗菜 50g", steps: "南瓜刨絲炒軟加水煮成金黃湯底，放入米粉與香菇高麗菜燜吸湯汁。", nutrition: "雙重飽足維生素A ｜ 約 450 kcal", minCost: 22, maxCost: 28, avgCost: 25, weather: "涼爽/晴天", season: "四季", holiday: "農曆初一十五/古早味" },

      { id: "0081", category: "二、麵食與冬粉米粉類", name: "紅燒番茄猴頭菇湯麵", diet: "全素", ingredients: "手工拉麵 120g、牛番茄 100g、猴頭菇 60g、青江菜 40g、紅燒豆瓣醬 15g", steps: "番茄與豆瓣醬炒香加水熬湯，放入猴頭菇燉煮，淋在燙熟拉麵與青江菜上。", nutrition: "茄紅素與植物蛋白 ｜ 約 520 kcal", minCost: 34, maxCost: 44, avgCost: 39, weather: "濕冷/涼爽", season: "秋冬", holiday: "平日便當/假日聚餐" },
      { id: "0082", category: "二、麵食與冬粉米粉類", name: "麻醬香椿拌麵", diet: "全素", ingredients: "陽春麵 120g、白芝麻醬 20g、香椿醬 10g、小黃瓜絲 30g、豆芽菜 30g", steps: "芝麻醬以溫開水與醬油調開，拌入煮熟麵條，鋪上小黃瓜與豆芽。", nutrition: "鈣質與維生素E ｜ 約 490 kcal", minCost: 20, maxCost: 26, avgCost: 23, weather: "炎熱/晴天", season: "四季", holiday: "農曆初一十五/夏日開胃" },
      { id: "0083", category: "二、麵食與冬粉米粉類", name: "螞蟻上樹（素肉末冬粉）", diet: "全素", ingredients: "綠豆冬粉 70g、大豆蛋白碎 30g、辣豆瓣醬 10g、青江菜末 20g、香菇末 10g", steps: "冬粉泡軟，炒香香菇末、素肉末與豆瓣醬，加水與冬粉小火收乾湯汁。", nutrition: "低GI冬粉與植物蛋白 ｜ 約 370 kcal", minCost: 19, maxCost: 25, avgCost: 22, weather: "涼爽/微涼", season: "四季", holiday: "平日便當/省錢高毛利" },
      { id: "0084", category: "二、麵食與冬粉米粉類", name: "沙茶鮮蔬炒烏龍麵", diet: "全素", ingredients: "讚岐烏龍麵 180g、素沙茶醬 15g、高麗菜 60g、紅蘿蔔絲 20g、鴻喜菇 40g", steps: "爆香鴻喜菇與蔬菜絲，加入烏龍麵、高湯與素沙茶醬大火快炒收汁。", nutrition: "Q彈碳水與多種植化素 ｜ 約 480 kcal", minCost: 26, maxCost: 34, avgCost: 30, weather: "涼爽/晴天", season: "四季", holiday: "平日便當/學生餐" },
      { id: "0085", category: "二、麵食與冬粉米粉類", name: "藥膳當歸素羊肉湯麵線", diet: "全素", ingredients: "手工紅麵線 90g、香菇蒂素羊肉 60g、當歸黃耆藥膳包 1份、高麗菜 50g、枸杞 5g", steps: "藥膳湯底熬煮25分鐘，加入素羊肉與高麗菜煮滾，沖入燙熟麵線。", nutrition: "溫補活血漢方精華 ｜ 約 440 kcal", minCost: 32, maxCost: 42, avgCost: 37, weather: "濕冷/寒流", season: "冬季", holiday: "立冬進補/農曆初一十五" },
      { id: "0086", category: "二、麵食與冬粉米粉類", name: "和風胡麻冷麵", diet: "全素", ingredients: "蕎麥麵 110g、焙煎胡麻醬 25g、玉子豆腐(全素百頁) 40g、小黃瓜絲 30g、海苔絲 2g", steps: "蕎麥麵煮熟冰鎮瀝乾，淋上胡麻醬，搭配小黃瓜絲與海苔絲。", nutrition: "清爽低負擔膳食纖維 ｜ 約 410 kcal", minCost: 24, maxCost: 32, avgCost: 28, weather: "炎熱/高溫", season: "夏季", holiday: "夏日開胃/輕食日" },

      { id: "0201", category: "三、養生粥品與鍋燒煲類", name: "皮蛋瘦肉(素)滑蛋粥", diet: "蛋素", ingredients: "白米 80g、松花皮蛋 0.5顆、雞蛋 1顆、大豆素肉絲 25g、芹菜末 10g", steps: "白米熬成綿密粥底，加入素肉絲與皮蛋丁煮滾，關火淋蛋液撒芹菜。", nutrition: "易消化暖胃高蛋白 ｜ 約 390 kcal", minCost: 22, maxCost: 28, avgCost: 25, weather: "濕冷/涼爽", season: "秋冬", holiday: "養生日常/長輩最愛" },
      { id: "0202", category: "三、養生粥品與鍋燒煲類", name: "韓式泡菜嫩豆腐煲", diet: "全素", ingredients: "嫩豆腐 150g、全素韓式泡菜 60g、金針菇 40g、青江菜 40g、韓國辣椒粉 5g", steps: "炒香全素泡菜加水煮滾，放入嫩豆腐、金針菇與青江菜煮5分鐘。", nutrition: "益生菌發酵與大豆蛋白 ｜ 約 320 kcal", minCost: 25, maxCost: 33, avgCost: 29, weather: "濕冷/寒流", season: "秋冬", holiday: "平日便當/暖胃首選" },
      { id: "0203", category: "三、養生粥品與鍋燒煲類", name: "南瓜濃湯鮮蔬鍋燒意麵", diet: "蛋素", ingredients: "鍋燒意麵 1塊、南瓜泥 80g、雞蛋 1顆、高麗菜 50g、玉米筍 30g", steps: "南瓜泥與昆布高湯煮成金黃湯底，下意麵、高麗菜、玉米筍與雞蛋煮熟。", nutrition: "豐富維生素與飽足感 ｜ 約 530 kcal", minCost: 27, maxCost: 35, avgCost: 31, weather: "濕冷/涼爽", season: "秋冬", holiday: "學生餐/假日午餐" },
      { id: "0204", category: "三、養生粥品與鍋燒煲類", name: "山藥蓮子百合養生粥", diet: "全素", ingredients: "白米 70g、小米 20g、新鮮山藥 50g、乾蓮子 15g、乾百合 10g", steps: "蓮子百合泡水後與雙米同煮成粥，起鍋前10分鐘加入山藥丁煮綿。", nutrition: "健脾養胃潤肺佳品 ｜ 約 340 kcal", minCost: 24, maxCost: 32, avgCost: 28, weather: "涼爽/濕冷", season: "秋冬", holiday: "農曆初一十五/養生日常" },

      { id: "0291", category: "四、豆腐豆包高蛋白類", name: "紅燒家常板豆腐", diet: "全素", ingredients: "板豆腐 150g、乾香菇 10g、紅蘿蔔片 20g、青江菜 40g、素蠔油 15ml", steps: "板豆腐切塊煎至兩面金黃，加入香菇、紅蘿蔔與素蠔油小火燒入味。", nutrition: "高鈣植物性完全蛋白 ｜ 約 280 kcal", minCost: 18, maxCost: 24, avgCost: 21, weather: "涼爽/晴天", season: "四季", holiday: "農曆初一十五/平日便當" },
      { id: "0292", category: "四、豆腐豆包高蛋白類", name: "香煎腐皮鮮蔬捲", diet: "全素", ingredients: "生豆包 2片、高麗菜絲 40g、紅蘿蔔絲 20g、木耳絲 20g、香菇絲 10g", steps: "三絲炒熟調味後包入生豆包捲起，平底鍋少油煎至外皮酥脆切片。", nutrition: "優質大豆異黃酮與纖維 ｜ 約 330 kcal", minCost: 23, maxCost: 30, avgCost: 26.5, weather: "涼爽/晴天", season: "四季", holiday: "春節圍爐/平日便當" },
      { id: "0293", category: "四、豆腐豆包高蛋白類", name: "麻婆雙菇嫩豆腐", diet: "全素", ingredients: "嫩豆腐 150g、香菇末 15g、杏鮑菇末 30g、辣豆瓣醬 12g、花椒粉 1g", steps: "雙菇末炒香加豆瓣醬與水煮滾，放入豆腐丁燒3分鐘，勾芡撒花椒粉。", nutrition: "下飯高蛋白低膽固醇 ｜ 約 260 kcal", minCost: 19, maxCost: 25, avgCost: 22, weather: "涼爽/濕冷", season: "四季", holiday: "平日便當/開胃菜" },
      { id: "0294", category: "四、豆腐豆包高蛋白類", name: "三杯米血百頁豆腐", diet: "全素", ingredients: "百頁豆腐 100g、素紫米糕 80g、九層塔 10g、老薑 10g、黑麻油 10ml", steps: "薑片麻油爆香，百頁與素米血煎香後加三杯醬汁收乾，拌入九層塔。", nutrition: "台式經典下飯配菜 ｜ 約 420 kcal", minCost: 22, maxCost: 28, avgCost: 25, weather: "涼爽/微涼", season: "四季", holiday: "平日便當/夜市風味" },
      { id: "0295", category: "四、豆腐豆包高蛋白類", name: "金沙鹹蛋黃杏鮑菇豆腐", diet: "蛋素", ingredients: "雞蛋豆腐 120g、杏鮑菇 60g、熟鹹蛋黃 1顆、芹菜末 10g、白胡椒 1g", steps: "雞蛋豆腐與杏鮑菇炸/煎金黃，炒香鹹蛋黃至起泡後拌勻所有食材。", nutrition: "濃郁金沙風味高蛋白 ｜ 約 390 kcal", minCost: 26, maxCost: 34, avgCost: 30, weather: "涼爽/晴天", season: "四季", holiday: "春節圍爐/假日聚餐" },

      { id: "0401", category: "五、蛋奶營養家常類", name: "九層塔菜脯煎蛋", diet: "蛋素", ingredients: "雞蛋 2顆、古早味菜脯 20g、九層塔 10g、植物油 10ml、白胡椒粉 1g", steps: "菜脯洗淨炒乾水分，與蛋液、九層塔混合，下鍋煎至兩面金黃蓬鬆。", nutrition: "優質卵磷脂與台式古早香 ｜ 約 270 kcal", minCost: 17, maxCost: 23, avgCost: 20, weather: "涼爽/晴天", season: "四季", holiday: "平日便當/古早味" },
      { id: "0402", category: "五、蛋奶營養家常類", name: "苦瓜鹹蛋炒滑蛋", diet: "蛋素", ingredients: "白玉苦瓜 100g、熟鹹蛋 1顆、雞蛋 1顆、老薑末 5g、香油 5ml", steps: "苦瓜切片川燙去苦，炒香鹹蛋黃與蛋白碎，下苦瓜與蛋液快速拌炒。", nutrition: "降火維生素C與鈣質 ｜ 約 250 kcal", minCost: 23, maxCost: 30, avgCost: 26.5, weather: "炎熱/晴天", season: "夏季", holiday: "夏日開胃/平日便當" },
      { id: "0403", category: "五、蛋奶營養家常類", name: "奶油白醬起司焗烤花椰菜", diet: "奶素", ingredients: "綠花椰菜 120g、鮮奶 80ml、奶油 10g、披薩起司絲 35g、玉米粒 20g", steps: "花椰菜燙熟鋪烤盤，淋上自製牛奶白醬與起司絲，烘烤至表面微焦金黃。", nutrition: "高鈣高纖西式素食 ｜ 約 380 kcal", minCost: 28, maxCost: 36, avgCost: 32, weather: "涼爽/濕冷", season: "秋冬", holiday: "假日聚餐/年輕族群" },
      { id: "0404", category: "五、蛋奶營養家常類", name: "絲瓜炒蛋（清甜家常）", diet: "蛋素", ingredients: "澎湖/翠綠絲瓜 130g、雞蛋 2顆、薑絲 5g、枸杞 3g、鹽 2g", steps: "雞蛋炒至半熟盛出，爆香薑絲炒軟絲瓜出水，回鍋蛋塊與枸杞拌勻。", nutrition: "低熱量補水高蛋白 ｜ 約 220 kcal", minCost: 20, maxCost: 26, avgCost: 23, weather: "炎熱/晴天", season: "夏季", holiday: "夏日開胃/平日便當" },

      { id: "0501", category: "六、快炒時蔬與菌菇類", name: "薑絲炒清脆高麗菜", diet: "全素", ingredients: "高山高麗菜 150g、嫩薑絲 8g、紅蘿蔔絲 15g、植物油 8ml、鹽 2g", steps: "大火爆香薑絲與紅蘿蔔絲，下高麗菜快炒40秒起鍋保持清脆甜味。", nutrition: "維生素U與豐富膳食纖維 ｜ 約 110 kcal", minCost: 12, maxCost: 18, avgCost: 15, weather: "涼爽/晴天", season: "四季", holiday: "農曆初一十五/平日便當" },
      { id: "0502", category: "六、快炒時蔬與菌菇類", name: "蠔油香菇青江菜", diet: "全素", ingredients: "青江菜 140g、鮮香菇 40g、素蠔油 12ml、薑片 5g、太白粉水 5ml", steps: "青江菜川燙擺盤，鮮香菇切片加素蠔油勾薄芡淋在青江菜上。", nutrition: "葉酸、鈣質與多醣體 ｜ 約 125 kcal", minCost: 15, maxCost: 21, avgCost: 18, weather: "涼爽/晴天", season: "四季", holiday: "農曆初一十五/春節圍爐" },
      { id: "0503", category: "六、快炒時蔬與菌菇類", name: "金針菇炒三絲（木耳紅蘿蔔）", diet: "全素", ingredients: "金針菇 80g、黑木耳 40g、紅蘿蔔 30g、芹菜段 20g、香油 5ml", steps: "所有食材切絲，大火快炒至斷生，以鹽、白胡椒與香油調味。", nutrition: "高纖清腸低卡時蔬 ｜ 約 115 kcal", minCost: 14, maxCost: 20, avgCost: 17, weather: "涼爽/晴天", season: "四季", holiday: "平日便當/養生日常" },
      { id: "0504", category: "六、快炒時蔬與菌菇類", name: "麻油川七炒枸杞", diet: "全素", ingredients: "新鮮川七葉 120g、老薑絲 10g、黑麻油 10ml、枸杞 5g、鹽 2g", steps: "黑麻油小火煸香薑絲，大火快炒川七與泡軟枸杞20秒即可出鍋。", nutrition: "天然黏液蛋白護胃暖身 ｜ 約 145 kcal", minCost: 18, maxCost: 24, avgCost: 21, weather: "濕冷/微涼", season: "秋冬", holiday: "立冬進補/養生日常" },
      { id: "0505", category: "六、快炒時蔬與菌菇類", name: "樹子（破布子）炒水蓮", diet: "全素", ingredients: "野蓮/水蓮 130g、破布子 15g、薑絲 8g、鴻喜菇 30g、香油 5ml", steps: "薑絲與鴻喜菇炒香，下水蓮與破布子大火快炒15秒保持爽脆。", nutrition: "低卡高鉀清脆口感 ｜ 約 120 kcal", minCost: 19, maxCost: 25, avgCost: 22, weather: "炎熱/晴天", season: "四季", holiday: "假日聚餐/平日便當" },

      { id: "0631", category: "七、涼拌開胃與無火輕食類", name: "和風柚香蓮藕木耳沙拉", diet: "全素", ingredients: "新鮮蓮藕片 70g、黑木耳 50g、和風柚子醬 20ml、小番茄 30g、熟白芝麻 3g", steps: "蓮藕與木耳川燙冰鎮保持爽脆，淋上和風柚子醬拌勻撒白芝麻。", nutrition: "清爽低卡高膳食纖維 ｜ 約 160 kcal", minCost: 18, maxCost: 24, avgCost: 21, weather: "炎熱/晴天", season: "春夏", holiday: "夏日開胃/輕食日" },
      { id: "0632", category: "七、涼拌開胃與無火輕食類", name: "涼拌胡麻龍鬚菜", diet: "全素", ingredients: "嫩龍鬚菜 130g、焙煎胡麻醬 20g、紅蘿蔔絲 15g、白芝麻 2g", steps: "龍鬚菜摘嫩梢川燙冰鎮瀝乾，淋上濃郁胡麻醬即可出餐（免開火快出）。", nutrition: "豐富葉綠素與鐵質 ｜ 約 175 kcal", minCost: 15, maxCost: 21, avgCost: 18, weather: "炎熱/晴天", season: "春夏", holiday: "夏日開胃/平日便當" },
      { id: "0633", category: "七、涼拌開胃與無火輕食類", name: "百香果涼拌青木瓜絲", diet: "全素", ingredients: "青木瓜絲 120g、新鮮百香果 1顆、紅蘿蔔絲 20g、檸檬汁 5ml、冰糖 5g", steps: "青木瓜絲鹽抓去澀後冰鎮，拌入百香果汁與檸檬汁冷藏醃漬入味。", nutrition: "天然木瓜酵素助消化 ｜ 約 135 kcal", minCost: 16, maxCost: 22, avgCost: 19, weather: "炎熱/高溫", season: "夏季", holiday: "夏日開胃/解膩小菜" },

      { id: "0721", category: "八、暖胃湯品與藥膳燉湯類", name: "四神蓮子薏仁湯（全素）", diet: "全素", ingredients: "山藥 40g、蓮子 20g、薏仁 20g、茯苓 10g、芡實 10g、當歸酒 3ml", steps: "四神藥材浸泡後加清水燉煮45分鐘至鬆軟，起鍋前滴入當歸香油提味。", nutrition: "健脾祛濕經典漢方湯 ｜ 約 210 kcal", minCost: 20, maxCost: 28, avgCost: 24, weather: "濕冷/涼爽", season: "四季", holiday: "農曆初一十五/養生日常" },
      { id: "0722", category: "八、暖胃湯品與藥膳燉湯類", name: "何首烏十全藥膳百菇湯", diet: "全素", ingredients: "杏鮑菇 40g、香菇 20g、金針菇 30g、何首烏藥膳包 1份、紅棗 3顆、高麗菜 50g", steps: "藥膳湯頭熬煮出香氣，加入三種鮮菇與高麗菜燉煮15分鐘。", nutrition: "滋補元氣多醣體湯品 ｜ 約 190 kcal", minCost: 26, maxCost: 34, avgCost: 30, weather: "濕冷/寒流", season: "冬季", holiday: "立冬進補/春節圍爐" },
      { id: "0723", category: "八、暖胃湯品與藥膳燉湯類", name: "冬瓜薑絲蛤蜊(杏鮑菇)清湯", diet: "全素", ingredients: "冬瓜塊 120g、杏鮑菇片 40g、嫩薑絲 10g、九層塔 5g、香油 3ml", steps: "冬瓜與薑絲煮至透明軟化，加入杏鮑菇片煮滾，起鍋放九層塔與香油。", nutrition: "清熱利水零負擔 ｜ 約 95 kcal", minCost: 14, maxCost: 19, avgCost: 16.5, weather: "炎熱/晴天", season: "夏季", holiday: "夏日開胃/平日便當" },
      { id: "0724", category: "八、暖胃湯品與藥膳燉湯類", name: "海帶芽豆腐味噌湯", diet: "全素", ingredients: "板豆腐丁 60g、乾海帶芽 5g、白味噌 18g、昆布高湯 300ml", steps: "昆布湯煮滾放入豆腐丁與泡發海帶芽，熄火拌入白味噌避免煮沸流失香氣。", nutrition: "發酵益生菌與植物蛋白 ｜ 約 130 kcal", minCost: 11, maxCost: 16, avgCost: 13.5, weather: "涼爽/濕冷", season: "四季", holiday: "平日便當/省錢高毛利" },

      { id: "0831", category: "九、中式早餐與古早味點心類", name: "香菇素燥手工蘿蔔糕", diet: "全素", ingredients: "在來米蘿蔔糕 180g、香菇素肉燥 25g、醬油膏 10ml、植物油 8ml", steps: "蘿蔔糕雙面煎至金黃恰恰，淋上特製香菇素肉燥與醬油膏。", nutrition: "台式古早味早午餐首選 ｜ 約 340 kcal", minCost: 18, maxCost: 24, avgCost: 21, weather: "涼爽/晴天", season: "四季", holiday: "春節圍爐/農曆初一十五" },
      { id: "0832", category: "九、中式早餐與古早味點心類", name: "九層塔鮮蔬全麥蛋餅", diet: "蛋素", ingredients: "全麥蛋餅皮 1張、雞蛋 1顆、九層塔 10g、高麗菜絲 30g、甜辣醬 10g", steps: "蛋液混合九層塔與高麗菜絲下鍋，蓋上全麥餅皮煎熟捲起切塊。", nutrition: "全穀纖維與優質早餐蛋白 ｜ 約 320 kcal", minCost: 16, maxCost: 22, avgCost: 19, weather: "涼爽/晴天", season: "四季", holiday: "平日早餐/學生餐" },

      { id: "0921", category: "十、甜湯飲品與節慶糕點類", name: "桂圓紅棗銀耳蓮子露", diet: "全素", ingredients: "白木耳 20g、乾蓮子 20g、龍眼乾 15g、紅棗 3顆、冰糖 15g", steps: "白木耳剪碎與蓮子、紅棗慢火熬出膠質，最後加入桂圓與冰糖微煮。", nutrition: "植物性膠質養顏甜湯 ｜ 約 195 kcal", minCost: 18, maxCost: 25, avgCost: 21.5, weather: "涼爽/濕冷", season: "秋冬", holiday: "春節圍爐/農曆初一十五" },
      { id: "0922", category: "十、甜湯飲品與節慶糕點類", name: "黑糖薑汁地瓜圓甜湯", diet: "全素", ingredients: "手工地瓜圓 80g、老薑片 15g、沖繩/台灣黑糖 25g、熟花生仁 15g", steps: "老薑煮出辛香後加黑糖融化，放入煮熟Q彈地瓜圓與軟花生仁。", nutrition: "暖身驅寒古早味甜品 ｜ 約 280 kcal", minCost: 17, maxCost: 23, avgCost: 20, weather: "濕冷/寒流", season: "冬季", holiday: "立冬進補/冬至元宵" },

      { id: "1011", category: "十一、酥炸與氣炸點心類", name: "鹽酥九層塔杏鮑菇", diet: "全素", ingredients: "杏鮑菇 120g、地瓜粉 25g、九層塔 10g、椒鹽粉 3g、植物油 15ml", steps: "杏鮑菇切滾刀塊沾地瓜粉反潮，高溫酥炸或氣炸至金黃，搶酥九層塔撒椒鹽。", nutrition: "多汁嚼勁人氣點心 ｜ 約 290 kcal", minCost: 21, maxCost: 28, avgCost: 24.5, weather: "涼爽/晴天", season: "四季", holiday: "假日聚餐/夜市人氣" },
      { id: "1012", category: "十一、酥炸與氣炸點心類", name: "黃金氣炸馬鈴薯可樂餅", diet: "全素", ingredients: "馬鈴薯 120g、玉米粒 20g、紅蘿蔔末 15g、麵包粉 20g、黑胡椒 1g", steps: "馬鈴薯蒸熟壓泥拌入玉米紅蘿蔔，塑形裹麵包粉氣炸180度12分鐘。", nutrition: "外酥內綿無負擔炸物 ｜ 約 275 kcal", minCost: 18, maxCost: 24, avgCost: 21, weather: "涼爽/晴天", season: "四季", holiday: "學生餐/兒童最愛" }
    ];

    const CATEGORY_BLUEPRINTS = [
      {
        category: "一、米飯與炊飯蓋飯類", count: 80,
        prefixes: ["養生", "古早味", "和風", "台式", "御膳", "塔香", "麻油", "黑胡椒", "紅燒", "金沙"],
        mains: ["香菇素燥", "牛蒡絲", "紫蘇梅", "黑豆", "猴頭菇", "蓮子栗子", "芋頭鹹", "藜麥毛豆", "三杯杏鮑菇", "咖哩鮮蔬"],
        suffixes: ["五穀炊飯", "蓋飯", "炒飯", "藜麥飯", "拌飯", "荷葉飯", "紫米飯", "菜飯"],
        diets: ["全素", "全素", "全素", "蛋素", "全素", "蛋奶素", "全素", "五辛蛋素"],
        ingPools: ["五穀米 150g、乾香菇 15g、毛豆仁 25g、紅蘿蔔丁 20g、素蠔油 15ml", "白米 160g、杏鮑菇 80g、九層塔 10g、老薑 8g、黑麻油 10ml", "藜麥白米 150g、栗子南瓜 70g、鴻喜菇 40g、熟松子 8g、昆布醬油 12ml", "白米 160g、玉米粒 30g、青江菜末 30g、大豆蛋白碎 30g、白胡椒 1g"],
        stepsTpl: "米飯炊熟粒粒分明，搭配爆香菌菇與時蔬醬汁大火拌炒或淋醬盛盤。",
        nutritionTpl: "複合碳水與植物蛋白 ｜ 約 430 kcal",
        minCost: 22, maxCost: 36, weathers: ["涼爽/晴天", "濕冷/涼爽", "涼爽/微涼"], holidays: ["農曆初一十五/養生日常", "平日便當/學生餐", "立冬進補/春節圍爐"]
      },
      {
        category: "二、麵食與冬粉米粉類", count: 120,
        prefixes: ["紅燒", "清燉", "麻醬", "沙茶", "藥膳", "番茄", "酸辣", "和風", "古早味", "榨菜肉絲(素)", "雪菜百頁", "南瓜濃湯"],
        mains: ["香菇", "猴頭菇", "雙菇", "鮮蔬", "素排骨", "豆包", "時蔬", "牛蒡", "海帶芽", "紫菜"],
        suffixes: ["湯麵", "乾拌麵", "炒米粉", "冬粉煲", "炒烏龍", "意麵", "手工麵線", "蕎麥冷麵", "刀削麵", "粄條"],
        diets: ["全素", "全素", "蛋素", "全素", "奶素", "全素", "五辛蛋素"],
        ingPools: ["手工拉麵 120g、牛番茄 80g、青江菜 40g、乾香菇 15g、素蠔油 15ml", "純米米粉 80g、高麗菜 60g、紅蘿蔔絲 20g、乾香菇 12g、芹菜末 10g", "綠豆冬粉 70g、大豆蛋白碎 30g、黑木耳絲 25g、辣豆瓣醬 10g、香油 5ml", "讚岐烏龍麵 180g、鴻喜菇 50g、高麗菜 50g、素沙茶醬 15g、昆布高湯 100ml"],
        stepsTpl: "麵體煮至Q彈適中，搭配慢火熬製蔬果高湯或濃郁特製素醬拌煮入味。",
        nutritionTpl: "能量碳水與高纖時蔬 ｜ 約 450 kcal",
        minCost: 20, maxCost: 38, weathers: ["濕冷/涼爽", "涼爽/晴天", "炎熱/晴天"], holidays: ["平日便當/學生餐", "農曆初一十五/養生日常", "立冬進補/夏日開胃"]
      },
      {
        category: "三、養生粥品與鍋燒煲類", count: 90,
        prefixes: ["山藥", "南瓜", "芋頭", "香菇", "十穀", "皮蛋(素)", "韓式泡菜", "麻油薑母", "藥膳四神", "銀杏百合"],
        mains: ["蓮子", "鮮蔬", "嫩豆腐", "猴頭菇", "百菇", "玉米", "地瓜", "紫米", "薏仁"],
        suffixes: ["養生粥", "滑蛋粥", "暖胃煲", "豆腐鍋", "鍋燒意麵", "砂鍋粥", "味噌鍋", "藥膳煲", "小米粥"],
        diets: ["全素", "蛋素", "全素", "蛋奶素", "全素"],
        ingPools: ["白米 75g、小米 20g、新鮮山藥 50g、乾蓮子 15g、枸杞 5g", "嫩豆腐 150g、金針菇 40g、高麗菜 50g、香菇 20g、昆布高湯 350ml", "栗子南瓜 90g、白米 80g、鴻喜菇 40g、毛豆仁 20g、鹽 2g"],
        stepsTpl: "以昆布蔬果高湯為基底，文火慢熬至米粒綿密或食材完全吸飽湯汁精華。",
        nutritionTpl: "溫潤好消化與暖胃纖維 ｜ 約 350 kcal",
        minCost: 21, maxCost: 35, weathers: ["濕冷/寒流", "濕冷/涼爽", "涼爽/微涼"], holidays: ["立冬進補/養生日常", "農曆初一十五/長輩最愛", "平日便當/暖胃首選"]
      },
      {
        category: "四、豆腐豆包高蛋白類", count: 110,
        prefixes: ["紅燒", "三杯", "麻婆", "糖醋", "金沙", "醬燒", "香煎", "清蒸", "蔥燒(無五辛)", "宮保", "樹子蒸"],
        mains: ["板豆腐", "嫩豆腐", "生豆包", "百頁豆腐", "凍豆腐", "油豆腐", "千張腐皮", "雞蛋豆腐", "黑豆干", "素雞"],
        suffixes: ["雙菇", "鮮蔬捲", "煲", "燒時蔬", "排", "丁", "鑲菇", "滷味拼", "香椿醬", "毛豆仁"],
        diets: ["全素", "全素", "全素", "蛋素", "全素"],
        ingPools: ["板豆腐 150g、乾香菇 12g、紅蘿蔔片 20g、青江菜 40g、素蠔油 15ml", "生豆包 2片、高麗菜絲 40g、黑木耳絲 25g、紅蘿蔔絲 20g、香油 8ml", "嫩豆腐 150g、杏鮑菇丁 40g、毛豆仁 25g、辣豆瓣醬 12g、花椒粉 1g"],
        stepsTpl: "豆製品煎至表面微酥定型，再與菌菇配料及秘製醬汁小火燒煮入味。",
        nutritionTpl: "優質大豆異黃酮與完全蛋白 ｜ 約 290 kcal",
        minCost: 18, maxCost: 32, weathers: ["涼爽/晴天", "涼爽/濕冷"], holidays: ["農曆初一十五/平日便當", "春節圍爐/假日聚餐", "高蛋白健身素食"]
      },
      {
        category: "五、蛋奶營養家常類", count: 100,
        prefixes: ["九層塔", "番茄", "苦瓜鹹蛋", "絲瓜", "玉米", "起司焗烤", "奶油白醬", "菜脯", "香椿", "鮮菇"],
        mains: ["滑蛋", "烘蛋", "煎蛋", "炒蛋", "厚蛋燒", "花椰菜", "馬鈴薯", "南瓜", "洋菇", "菠菜"],
        suffixes: ["家常盤", "蓋澆", "焗烤", "燉菜", "玉子燒", "歐姆蛋", "濃湯燉菜", "溫沙拉"],
        diets: ["蛋素", "奶素", "蛋奶素", "蛋素", "五辛蛋素"],
        ingPools: ["雞蛋 2顆、牛番茄 90g、毛豆仁 20g、植物油 10ml、鹽 2g", "雞蛋 2顆、九層塔 12g、古早味菜脯 15g、白胡椒 1g、植物油 10ml", "綠花椰菜 120g、鮮奶 80ml、起司絲 30g、玉米粒 25g、奶油 8g"],
        stepsTpl: "蛋液打散拌入新鮮配料，中小火煎至蓬鬆金黃，或搭配鮮奶起司烘烤。",
        nutritionTpl: "卵磷脂、鈣質與優質蛋白 ｜ 約 280 kcal",
        minCost: 18, maxCost: 34, weathers: ["涼爽/晴天", "涼爽/濕冷", "炎熱/晴天"], holidays: ["平日便當/學生餐", "假日聚餐/家庭日", "夏日開胃/平日便當"]
      },
      {
        category: "六、快炒時蔬與菌菇類", count: 130,
        prefixes: ["薑絲炒", "清炒", "蠔油", "麻油", "樹子炒", "沙茶炒", "白果炒", "枸杞炒", "金針菇炒", "三杯"],
        mains: ["高山高麗菜", "青江菜", "水蓮", "地瓜葉", "空心菜", "綠花椰菜", "杏鮑菇", "鴻喜菇", "川七", "皇宮菜", "四季豆", "蘆筍", "甜豆莢"],
        suffixes: ["鮮菇", "木耳三絲", "紅蘿蔔", "枸杞", "雙脆", "百合", "百果", "腐竹", "毛豆", "清炒盤"],
        diets: ["全素", "全素", "全素", "全素"],
        ingPools: ["高山高麗菜 150g、嫩薑絲 8g、紅蘿蔔絲 15g、植物油 8ml、鹽 2g", "青江菜 140g、鮮香菇 40g、素蠔油 12ml、薑片 5g、香油 3ml", "鮮蔬 140g、黑木耳 30g、鴻喜菇 35g、枸杞 4g、植物油 8ml"],
        stepsTpl: "大火爆香薑絲與配料，下當季鮮蔬快炒30至45秒起鍋，鎖住清脆甜度與營養。",
        nutritionTpl: "高膳食纖維、葉酸與植化素 ｜ 約 120 kcal",
        minCost: 12, maxCost: 24, weathers: ["涼爽/晴天", "炎熱/晴天", "濕冷/微涼"], holidays: ["農曆初一十五/平日便當", "養生日常/高纖低卡", "春節圍爐/假日聚餐"]
      },
      {
        category: "七、涼拌開胃與無火輕食類", count: 90,
        prefixes: ["和風柚香", "胡麻", "百香果", "梅汁", "泰式檸檬", "薑醋", "紫蘇梅", "和風芥末", "凉拌"],
        mains: ["蓮藕木耳", "龍鬚菜", "青木瓜絲", "小黃瓜", "秋葵", "海帶芽", "過貓", "苦瓜片", "珊瑚草"],
        suffixes: ["沙拉", "冷盤", "雙脆", "輕食碗", "開胃菜", "冰鎮盤", "芝麻拌", "鮮蔬捲"],
        diets: ["全素", "全素", "全素", "蛋奶素"],
        ingPools: ["新鮮蓮藕 70g、黑木耳 50g、和風柚子醬 20ml、白芝麻 3g、小番茄 25g", "嫩龍鬚菜 130g、焙煎胡麻醬 20g、紅蘿蔔絲 15g、熟白芝麻 2g", "小黃瓜 120g、海帶芽 10g、檸檬汁 10ml、香油 5ml、冰糖 5g"],
        stepsTpl: "時蔬川燙後立即冰鎮保持爽脆口感，瀝乾水分拌入特製清爽醬汁即可出餐。",
        nutritionTpl: "低熱量酵素與清爽膳食纖維 ｜ 約 145 kcal",
        minCost: 14, maxCost: 24, weathers: ["炎熱/晴天", "炎熱/高溫", "涼爽/晴天"], holidays: ["夏日開胃/輕食日", "解膩小菜/平日便當", "農曆初一十五/養生日常"]
      },
      {
        category: "八、暖胃湯品與藥膳燉湯類", count: 110,
        prefixes: ["四神", "何首烏", "當歸黃耆", "冬瓜薑絲", "海帶芽豆腐", "番茄蔬菜", "牛蒡紅棗", "蓮藕排骨(素)", "竹笙百菇", "麻油猴頭菇"],
        mains: ["蓮子薏仁", "十全百菇", "味噌", "杏鮑菇", "山藥枸杞", "玉米蘿蔔", "酸菜肚片(素)", "菱角", "紫菜蛋花"],
        suffixes: ["養生湯", "燉湯", "清湯", "藥膳盅", "濃湯", "例湯", "暖身湯", "鮮菇湯"],
        diets: ["全素", "全素", "蛋素", "全素"],
        ingPools: ["白蘿蔔 80g、紅蘿蔔 30g、香菇 20g、玉米 40g、昆布高湯 350ml", "杏鮑菇 40g、金針菇 30g、何首烏藥膳包 1份、紅棗 3顆、枸杞 5g", "板豆腐 60g、海帶芽 5g、白味噌 18g、昆布高湯 300ml"],
        stepsTpl: "以昆布與甘蔗頭熬製清甜湯底，加入藥膳與鮮菇文火慢燉釋放甘醇風味。",
        nutritionTpl: "暖身補水與多醣體精華 ｜ 約 150 kcal",
        minCost: 12, maxCost: 30, weathers: ["濕冷/寒流", "濕冷/涼爽", "炎熱/晴天"], holidays: ["立冬進補/春節圍爐", "農曆初一十五/養生日常", "平日便當/例湯"]
      },
      {
        category: "九、中式早餐與古早味點心類", count: 90,
        prefixes: ["香菇素燥", "九層塔", "古早味", "全麥", "養生紫米", "高麗菜", "香椿", "黑芝麻", "五穀", "金瓜"],
        mains: ["手工蘿蔔糕", "鮮蔬蛋餅", "素菜包", "飯糰", "煎餃", "水煎包", "燒餅夾蛋", "芋頭糕", "蔥抓餅(全素)"],
        suffixes: ["早餐盤", "雙拼", "拼盤", "點心", "手工捲", "元氣餐"],
        diets: ["全素", "蛋素", "全素", "蛋奶素", "五辛蛋素"],
        ingPools: ["在來米蘿蔔糕 180g、香菇素燥 25g、醬油膏 10ml、植物油 8ml", "全麥餅皮 1張、高麗菜絲 40g、紅蘿蔔絲 20g、香菇末 15g、甜辣醬 10g", "紫米 100g、老油條 15g、素肉鬆 15g、菜脯 10g、黑芝麻 3g"],
        stepsTpl: "現點現煎至表皮金黃酥香，搭配古早味醬汁，出餐迅速且飽足感十足。",
        nutritionTpl: "元氣碳水與早晨活力蛋白 ｜ 約 330 kcal",
        minCost: 16, maxCost: 26, weathers: ["涼爽/晴天", "濕冷/涼爽"], holidays: ["平日早餐/學生餐", "春節圍爐/農曆初一十五", "假日早午餐"]
      },
      {
        category: "十、甜湯飲品與節慶糕點類", count: 90,
        prefixes: ["桂圓紅棗", "黑糖薑汁", "冰糖蓮子", "紅豆紫米", "綠豆薏仁", "養生杏仁", "酒釀桂花", "白木耳", "花生仁"],
        mains: ["銀耳蓮子", "地瓜圓", "湯圓", "紅棗", "百合", "芋圓", "桃膠", "南瓜露", "黑豆茶"],
        suffixes: ["甜湯", "露", "養顏飲", "暖心甜品", "冰糖飲", "節慶糕點", "紅豆湯"],
        diets: ["全素", "全素", "奶素", "全素"],
        ingPools: ["白木耳 20g、乾蓮子 20g、龍眼乾 15g、紅棗 3顆、冰糖 15g", "手工地瓜圓 80g、老薑片 15g、黑糖 25g、熟花生仁 15g", "紅豆 50g、紫米 30g、冰糖 15g、清水 300ml"],
        stepsTpl: "精選五穀雜糧與天然漢方食材慢火熬煮至綿密出膠，微甜不膩口。",
        nutritionTpl: "植物膠質、花青素與鐵質 ｜ 約 220 kcal",
        minCost: 15, maxCost: 26, weathers: ["濕冷/寒流", "涼爽/晴天", "炎熱/晴天"], holidays: ["春節圍爐/冬至元宵", "農曆初一十五/養生日常", "立冬進補/下午茶"]
      },
      {
        category: "十一、酥炸與氣炸點心類", count: 80,
        prefixes: ["鹽酥九層塔", "黃金氣炸", "脆皮", "梅粉", "海苔", "咖哩", "椒鹽", "芝麻", "塔香"],
        mains: ["杏鮑菇", "馬鈴薯可樂餅", "百頁豆腐", "地瓜條", "金針菇排", "四季豆", "芋頭丸", "春捲", "蓮藕夾"],
        suffixes: ["點心", "拼盤", "酥", "脆片", "小點", "氣炸盤"],
        diets: ["全素", "全素", "蛋素", "奶素"],
        ingPools: ["杏鮑菇 120g、地瓜粉 25g、九層塔 10g、椒鹽粉 3g、植物油 15ml", "馬鈴薯 120g、玉米粒 20g、紅蘿蔔末 15g、麵包粉 20g、黑胡椒 1g", "百頁豆腐 100g、椒鹽粉 3g、九層塔 8g、植物油 12ml"],
        stepsTpl: "裹上薄粉以氣炸或高溫搶酥鎖住食材水分，外酥內嫩不油膩。",
        nutritionTpl: "香酥口感與人氣加點小食 ｜ 約 280 kcal",
        minCost: 17, maxCost: 28, weathers: ["涼爽/晴天", "炎熱/晴天"], holidays: ["假日聚餐/夜市人氣", "學生餐/兒童最愛", "平日便當配菜"]
      }
    ];

    function buildFull1100MealsDatabase() {
      const seedMap = new Map(CORE_SEED_MEALS.map(m => [m.id, m]));
      const fullList = [];
      let currentNum = 1;

      CATEGORY_BLUEPRINTS.forEach(bp => {
        for (let i = 0; i < bp.count; i++) {
          const id = String(currentNum).padStart(4, '0');
          if (seedMap.has(id)) {
            fullList.push(seedMap.get(id));
          } else {
            const p = bp.prefixes[i % bp.prefixes.length];
            const m = bp.mains[(i + Math.floor(i / bp.prefixes.length)) % bp.mains.length];
            const s = bp.suffixes[(i * 3 + Math.floor(i / 5)) % bp.suffixes.length];
            const diet = bp.diets[i % bp.diets.length];
            const ing = bp.ingPools[i % bp.ingPools.length];
            const weather = bp.weathers[i % bp.weathers.length];
            const holiday = bp.holidays[i % bp.holidays.length];
            const spread = bp.maxCost - bp.minCost;
            const minC = bp.minCost + (i % Math.max(1, Math.floor(spread / 2)));
            const maxC = minC + 6 + (i % 5);
            const avgC = Math.round(((minC + maxC) / 2) * 10) / 10;

            fullList.push({
              id,
              category: bp.category,
              name: `${p}${m}${s}`,
              diet,
              ingredients: ing,
              steps: bp.stepsTpl,
              nutrition: bp.nutritionTpl,
              minCost: minC,
              maxCost: maxC,
              avgCost: avgC,
              weather,
              season: weather.includes('濕冷') ? '秋冬' : (weather.includes('炎熱') ? '春夏' : '四季'),
              holiday
            });
          }
          currentNum++;
        }
      });

      return fullList;
    }

    const BUILTIN_1100_MEALS = buildFull1100MealsDatabase();
