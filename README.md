# Veggie AI 模組化版本
將本資料夾內容合併至原 GitHub 專案根目錄，保留原 CSV 與 images/images 圖片。不要刪除原資料。
在 Colab 的儲存庫根目錄執行 `python tools/build_images.py`，確認缺號與重複編號，並提交 data/dish_images.json 與本次新增檔案。
圖片對照依檔名前綴編號，仍需人工確認菜名一致。重複編號不自動選圖。缺圖顯示提示。手動匯入及示範資料不配圖，避免錯配。
原介面與演算法保留；成本頁與問卷串接仍是預留功能。Gemini 金鑰只存在當次頁面記憶體，正式上線仍應使用後端代理。舊版 localStorage 金鑰請自行清除並視情況輪替。
JS 使用依序載入的 classic scripts，保留原 inline 事件相容性，不需要 npm。正式 CSV 檔名保持 Taiwan vegetarian meal 1100.csv。

## Excel 匯出
新版以 ExcelJS CDN 產生含嵌入圖片的 XLSX。需網路與正式 CSV、圖片對照表。缺圖時仍匯出文字。
