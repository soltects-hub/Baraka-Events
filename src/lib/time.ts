/** Lahore local time, "12:41", for the hero's status line. */
export function lahoreTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Karachi' }).format(new Date());
  } catch {
    return '';
  }
}
