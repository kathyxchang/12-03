// 每日任務規則：今天的任務有沒有達成
// 對應規則書：「每日任務與結算」；任務內容在 days.js
// 驗收：npm run check 的「每日任務規則」

import { GYOZA_IDS } from '../menu.js';

// 輸入：
//   task    今天的任務（days.js 裡的 { id, text, bonus }）
//   report  今天的營業結果，會用到的欄位：
//             report.wasteTotal  今天報廢的總份數
//             report.visits      每位客人的結果陣列，每筆有 outcome（'bought'、'sold_out'…）
//             report.sold        每樣菜賣出幾份，例如 { signature: 20, tea: 5 }
//             report.starsAfter  打烊後的星等
//             report.profit      今天的淨利（不含獎金）
// 回傳：'done'（達成）| 'failed'（沒達成）| 'wip'（施工中）
export function checkTask(task, report) {
  const pass = (ok) => (ok ? 'done' : 'failed');

  switch (task.id) {
    // 第 1 天：零報廢
    case 'zero-waste':
      return pass(report.wasteTotal === 0);

    // 第 2 天：沒有任何客人因為賣完而什麼都沒買
    case 'no-soldout-leave':
      return pass(!report.visits.some((v) => v.outcome === 'sold_out'));

    // 第 3 天：單日賣出 30 份以上鍋貼（三種合計）
    case 'gyoza-30': {
      const gyozaSold = GYOZA_IDS.reduce((sum, id) => sum + (report.sold[id] ?? 0), 0);
      return pass(gyozaSold >= 30);
    }

    // 第 4 天：打烊後星等達到 4 顆以上
    case 'stars-4':
      return pass(report.starsAfter >= 4);

    // 第 5 天：單日淨利 800 元以上（不含獎金）
    case 'profit-800':
      return pass(report.profit >= 800);

    default:
      return 'wip';
  }
}
