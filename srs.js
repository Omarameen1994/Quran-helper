/* ============================================================
   مُحفِّظ - نظام التكرار المتباعد (SM-2 المعدّل)
   ============================================================
   كل آية لها سجل: { reps, ef, interval, due, last, history }
   - reps: عدد المراجعات الناجحة المتتالية
   - ef: عامل السهولة (1.3 إلى 2.5+)
   - interval: المدة بالأيام للمراجعة القادمة
   - due: تاريخ الاستحقاق (timestamp)
   - last: آخر مراجعة (timestamp)
   - history: مصفوفة [{ date, q }] آخر 30 مراجعة
   ============================================================ */

const SRS = (() => {
  const DAY_MS = 24 * 60 * 60 * 1000;

  function newCard() {
    return {
      reps: 0,
      ef: 2.5,
      interval: 0,
      due: Date.now(),
      last: 0,
      history: []
    };
  }

  /**
   * SM-2: حدّث البطاقة بناءً على جودة الإجابة (0-5)
   * 0-2 = فشل (إعادة)، 3+ = نجاح
   */
  function rate(card, quality) {
    if (!card) card = newCard();
    quality = Math.max(0, Math.min(5, quality));

    if (quality < 3) {
      card.reps = 0;
      card.interval = 1;
    } else {
      if (card.reps === 0) card.interval = 1;
      else if (card.reps === 1) card.interval = 6;
      else card.interval = Math.round(card.interval * card.ef);
      card.reps += 1;
    }

    card.ef = card.ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    if (card.ef < 1.3) card.ef = 1.3;

    const now = Date.now();
    card.last = now;
    card.due = now + card.interval * DAY_MS;
    card.history.push({ date: now, q: quality });
    if (card.history.length > 30) card.history.shift();

    return card;
  }

  /**
   * هل البطاقة مستحقة المراجعة الآن؟
   */
  function isDue(card) {
    if (!card) return false;
    return card.due <= Date.now();
  }

  /**
   * اعتبر الآية محفوظة إذا تجاوزت reps>=3 وefكبير
   */
  function isMemorized(card) {
    if (!card) return false;
    return card.reps >= 3 && card.interval >= 7;
  }

  /**
   * نسبة الإتقان (0-1) لاستخدامها في الخريطة الحرارية
   */
  function masteryLevel(card) {
    if (!card || card.reps === 0) return 0;
    if (card.interval >= 30) return 1;
    if (card.interval >= 14) return 0.75;
    if (card.interval >= 7) return 0.5;
    if (card.interval >= 1) return 0.25;
    return 0.1;
  }

  /**
   * عدد الأيام حتى الاستحقاق التالي
   */
  function daysUntilDue(card) {
    if (!card) return 0;
    return Math.max(0, Math.ceil((card.due - Date.now()) / DAY_MS));
  }

  return {
    newCard,
    rate,
    isDue,
    isMemorized,
    masteryLevel,
    daysUntilDue
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = SRS;
