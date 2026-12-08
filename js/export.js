// Excel export: embed actual dish images as PNG (Excel does not support WebP reliably).
let excelExportBusy = false;
async function exportImagePng(meal) {
  const path = officialData && dishImageManifest.get(Number(meal.id));
  if (!path) return null;
  const response = await fetch('./' + path);
  if (!response.ok) throw new Error('HTTP ' + response.status);
  const url = URL.createObjectURL(await response.blob());
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = 180; canvas.height = 120;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0,0,180,120);
    const scale = Math.min(180/img.naturalWidth,120/img.naturalHeight);
    const w = img.naturalWidth*scale, h = img.naturalHeight*scale;
    ctx.drawImage(img,(180-w)/2,(120-h)/2,w,h);
    return canvas.toDataURL('image/png');
  } finally { URL.revokeObjectURL(url); }
}
async function exportSelectedExcel() {
  if (excelExportBusy) return;
  if (!selectedMap.size) return showToast('請先挑選至少一道餐點再匯出！','error');
  if (!window.ExcelJS) return showToast('Excel 元件載入失敗，請確認網路後重新整理。','error');
  excelExportBusy = true;
  const buttons = [...document.querySelectorAll('[onclick="exportSelectedExcel()"]')];
  buttons.forEach(b=>b.disabled=true);
  try {
    const entries = [...selectedMap.values()];
    const book = new ExcelJS.Workbook();
    const sheet = book.addWorksheet('今日菜單',{views:[{state:'frozen',ySplit:1}]});
    sheet.columns = [ ['順序',8],['成品圖',28],['挑選來源',16],['編號',12],['餐點分類',25],['餐點名稱',32],['素別',14],['平均預估成本(NT$)',23],['所需食材（單人份）',48],['烹調做法',55],['AI推薦理由',45] ].map(([header,width])=>({header,width}));
    sheet.getRow(1).height=30;
    sheet.getRow(1).eachCell(c=>{c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF245E3B'}};c.font={bold:true,color:{argb:'FFFFFFFF'}};c.alignment={vertical:'middle',horizontal:'center',wrapText:true};});
    let missing=0;
    showToast('正在製作 Excel，請稍候…','success');
    for (const [i,{meal,source,reason}] of entries.entries()) {
      const row=sheet.addRow([i+1,'',source==='human'?'人工挑選':'AI智慧推薦',String(meal.id),meal.category,meal.name,meal.diet,Number(meal.avgCost),meal.ingredients,meal.steps,reason||'']);
      row.height=100;
      row.eachCell({includeEmpty:true},c=>{c.alignment={vertical:'middle',wrapText:true};if(i%2===1)c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFF0F6F1'}};});
      row.getCell(8).numFmt='"NT$" #,##0.00';
      try {
        const png=await exportImagePng(meal);
        if(!png) throw new Error('無對照圖片');
        const id=book.addImage({base64:png,extension:'png'});
        sheet.addImage(id,{tl:{col:1.05,row:row.number-1+0.04},ext:{width:180,height:120},editAs:'oneCell'});
      } catch(e) { missing++; row.getCell(2).value='圖片未取得'; console.warn(meal.id,e); }
    }
    sheet.autoFilter={from:'A1',to:'K1'};
    const bytes=await book.xlsx.writeBuffer();
    const url=URL.createObjectURL(new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
    const a=document.createElement('a');a.href=url;a.download=`素食智慧菜單_${entries.length}道_${new Date().toLocaleDateString('sv-SE')}.xlsx`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
    showToast(missing?`Excel 已產生，${missing} 道圖片未取得。`:'Excel 含圖片已產生！',missing?'error':'success');
  } catch(e) {console.error(e);showToast('Excel 匯出失敗，請查看瀏覽器錯誤訊息。','error');}
  finally {excelExportBusy=false;buttons.forEach(b=>b.disabled=false);}
}
