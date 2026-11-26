# The Last Hope V2.6.0
將 ZIP 解壓覆蓋 V2.5.6 的程式檔，保留 assets。Live Server 開啟 index.html。
新增素材：assets/lab/lobby_background.png、dorm_background.png、merchant_background.png；assets/characters/merchant/merchant_spritesheet.png（4欄2列）；assets/item/ 下18張 PNG，名稱見 js/baseState.js。
大廳 WASD 移動，F 互動：中央大門任務、左上寢室、右上植物實驗室、左下商人、右下封閉。寢室 B 選家具，左鍵放置、右鍵收回、Esc 結束。商人每5分鐘刷新4種商品，每種每輪一件。通關時每個取得的關卡金幣換100基地金幣，初始關卡10枚不計。存檔使用 localStorage，同一 Live Server 網址才會保留。未提供素材時背景或家具可能缺失。商人以整張8格圖切換姿勢，非逐幀動畫；若原圖有背景及框線會保留。場景入口座標依草圖估算，可在 scenes/base.js 調整。未進行瀏覽器實測。
