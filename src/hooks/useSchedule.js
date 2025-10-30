import { useCallback, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { isAfter, parseISO } from 'date-fns';
import { createBlankEvent, groupEventsByDay, minutesBetween, sortEvents } from '../utils/schedule';

const STORAGE_KEY = 'myday::schedule';

const demoEvents = [
  {
    id: '1',
    title: 'Daily standup',
    date: new Date().toISOString(),
    startTime: '09:00',
    endTime: '09:15',
    location: 'Remote',
    notes: 'Team sync to review blockers.',
    completed: false,
    category: 'Team'
  },
  {
    id: '2',
    title: 'Focus time',
    date: new Date().toISOString(),
    startTime: '10:00',
    endTime: '12:00',
    location: 'Home office',
    notes: 'Heads-down work on the sprint goal.',
    completed: false,
    category: 'Deep Work'
  },
  {
    id: '3',
    title: 'Gym session',
    date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    startTime: '18:30',
    endTime: '19:45',
    location: 'Fitness Center',
    notes: 'Strength training and stretching.',
    completed: false,
    category: 'Personal'
  }
];

const parseEvents = (items = []) =>
  items.map((event) => ({
    ...event,
    date: event.date
  }));

export const useSchedule = () => {
  const [events, setEvents] = useState([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = parseEvents(JSON.parse(stored));
          setEvents(sortEvents(parsed));
        } else {
          setEvents(sortEvents(demoEvents));
        }
      } catch (error) {
        console.warn('Unable to load schedule', error);
        setEvents(sortEvents(demoEvents));
      } finally {
        setIsReady(true);
      }
    };

    load();
  }, []);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    const persist = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(events));
      } catch (error) {
        console.warn('Unable to persist schedule', error);
      }
    };

    persist();
  }, [events, isReady]);

  const addEvent = useCallback((input) => {
    setEvents((current) => sortEvents([...current, createBlankEvent(input)]));
  }, []);

  const updateEvent = useCallback((id, updates) => {
    setEvents((current) =>
      sortEvents(
        current.map((event) =>
          event.id === id
            ? {
                ...event,
                ...updates
              }
            : event
        )
      )
    );
  }, []);

  const removeEvent = useCallback((id) => {
    setEvents((current) => current.filter((event) => event.id !== id));
  }, []);

  const toggleComplete = useCallback((id) => {
    setEvents((current) =>
      current.map((event) =>
        event.id === id
          ? {
              ...event,
              completed: !event.completed
            }
          : event
      )
    );
  }, []);

  const metrics = useMemo(() => {
    const today = new Date();
    const upcoming = events.filter((event) => isAfter(parseISO(event.date), today));
    const totalFocusMinutes = events.reduce(
      (minutes, event) => minutes + Math.max(minutesBetween(event.startTime, event.endTime), 0),
      0
    );

    return {
      totalEvents: events.length,
      upcomingCount: upcoming.length,
      totalFocusMinutes
    };
  }, [events]);

  const groupedEvents = useMemo(() => groupEventsByDay(events), [events]);

  return {
    isReady,
    events,
    groupedEvents,
    metrics,
    addEvent,
    updateEvent,
    removeEvent,
    toggleComplete
  };
};
