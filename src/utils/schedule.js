import { format, parseISO } from 'date-fns';

const pad = (value) => String(value).padStart(2, '0');

const generateId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const createBlankEvent = ({
  title = '',
  date = new Date().toISOString(),
  startTime = '09:00',
  endTime = '10:00',
  location = '',
  notes = '',
  category = 'General',
  completed = false
} = {}) => ({
  id: generateId(),
  title,
  date,
  startTime,
  endTime,
  location,
  notes,
  category,
  completed
});

export const sortEvents = (events) =>
  [...events].sort((a, b) => {
    const aDate = parseISO(a.date);
    const bDate = parseISO(b.date);

    if (aDate.getTime() === bDate.getTime()) {
      return a.startTime.localeCompare(b.startTime);
    }

    return aDate.getTime() - bDate.getTime();
  });

export const groupEventsByDay = (events) => {
  const grouped = events.reduce((acc, event) => {
    const key = format(parseISO(event.date), 'yyyy-MM-dd');
    if (!acc[key]) {
      acc[key] = [];
    }

    acc[key].push(event);
    return acc;
  }, {});

  Object.keys(grouped).forEach((key) => {
    grouped[key] = sortEvents(grouped[key]);
  });

  return grouped;
};

export const getHumanDateLabel = (date, { withWeekday = true } = {}) => {
  const pattern = withWeekday ? 'EEEE, dd MMMM yyyy' : 'dd MMMM yyyy';
  return format(parseISO(date), pattern);
};

export const minutesBetween = (startTime, endTime) => {
  const [startHour, startMinute] = startTime.split(':').map(Number);
  const [endHour, endMinute] = endTime.split(':').map(Number);

  return (endHour - startHour) * 60 + (endMinute - startMinute);
};

export const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  if (!hours) {
    return `${remainder} phút`;
  }
  if (!remainder) {
    return `${hours} giờ`;
  }
  return `${hours} giờ ${pad(remainder)} phút`;
};
