import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import advancedFormat from 'dayjs/plugin/advancedFormat';

dayjs.extend(duration);
dayjs.extend(advancedFormat);

export const formatVitaItemDuration = (startDate: Date, endDate?: Date): string => {
  // Mar 2022 - Apr 2023 (1 year 2 months)
  // Aug 2013 - now (12 months)

  const start = dayjs(startDate);
  const end = dayjs(endDate);

  const formattedStart = start.format('MMM YYYY');
  const formattedEnd = endDate ? end.format('MMM YYYY') : 'now';

  const totalMonths = end.diff(start, 'month');
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  let durationString = '';
  if (years > 0) {
    durationString += `${years} year${years > 1 ? 's' : ''}`;
  }
  if (months > 0) {
    if (years > 0) {
      durationString += ' ';
    }
    durationString += `${months} month${months > 1 ? 's' : ''}`;
  }

  return `${formattedStart} - ${formattedEnd} (${durationString})`;
}