// 收支規則：廚餘清潔費、每天的淨利
// 對應規則書：「收支與廚餘清潔費」
// 驗收：npm run check 的「收支規則」

import { WASTE_FEE } from '../config.js';

// 輸入：當天所有菜報廢份數的合計
// 回傳：清潔費（元）
export function wasteFee(wasteTotal) {
  // 0～5 份免費
  if (wasteTotal <= WASTE_FEE.freeUpTo) return 0;
  // 超過 5 份的部分，每份 3 元
  let fee = (wasteTotal - WASTE_FEE.freeUpTo) * WASTE_FEE.perUnit;
  // 16 份以上（超過 15 份），另加 50 元大型廚餘清運費
  if (wasteTotal > WASTE_FEE.bigThreshold) fee += WASTE_FEE.bigFee;
  return fee;
}

// 輸入：營業收入、備貨成本、宣傳費、廚餘清潔費
// 回傳：當天淨利（元，不含任務獎金）
export function dailyProfit({ revenue, stockCost, promoCost, wasteFee }) {
  // 淨利 ＝ 營業收入 − 備貨成本 − 宣傳費 − 廚餘清潔費（任務獎金另外加）
  return revenue - stockCost - promoCost - wasteFee;
}
