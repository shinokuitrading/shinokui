import { WarningScrollReady } from "./WarningScrollRestoration";
import styles from "./AlcoholWarning.module.css";

// Reserve a separate viewport area; legal review must confirm area and lettering
// measurements before publication. Taiwanese notices stay in Chinese in both locales.
export function AlcoholWarning() {
  return <aside className={styles.warning} lang="zh-Hant-TW" aria-label="酒類廣告警語"><WarningScrollReady /><span>禁止酒駕</span><span>飲酒過量，有害健康</span></aside>;
}
