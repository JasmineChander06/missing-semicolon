// Format a deadline string (YYYY-MM-DD or ISO) as a Tick-Tock Shock countdown
export function formatDeadlineCountdown(
  deadline: string,
  nowMs: number = Date.now(),
): { label: string; isUrgent: boolean; isExpired: boolean } {
  if (!deadline) {
    return { label: 'No deadline', isUrgent: false, isExpired: false };
  }

  // Date-only values count down to end of that local day
  const targetStr = /^\d{4}-\d{2}-\d{2}$/.test(deadline)
    ? `${deadline}T23:59:59`
    : deadline;
  const targetMs = new Date(targetStr).getTime();

  if (Number.isNaN(targetMs)) {
    return { label: deadline, isUrgent: false, isExpired: false };
  }

  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) {
    return { label: 'Time is up!', isUrgent: true, isExpired: true };
  }

  const totalMinutes = Math.floor(diffMs / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  const label =
    days > 0 ? `${days}d ${hours}h ${minutes}m left` : `${hours}h ${minutes}m left`;

  return {
    label,
    isUrgent: days < 3,
    isExpired: false,
  };
}
