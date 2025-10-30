import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatDuration, minutesBetween } from '../utils/schedule';

export const EventCard = ({ event, onToggle, onEdit, onDelete }) => {
  const duration = minutesBetween(event.startTime, event.endTime);
  return (
    <Pressable style={[styles.card, event.completed && styles.completed]} onPress={() => onToggle(event.id)}>
      <View style={styles.header}>
        <Text style={[styles.title, event.completed && styles.completedTitle]}>{event.title}</Text>
        <Text style={styles.category}>{event.category}</Text>
      </View>
      <Text style={styles.meta}>
        {event.startTime} - {event.endTime} · {formatDuration(duration)}
      </Text>
      {event.location ? <Text style={styles.location}>{event.location}</Text> : null}
      {event.notes ? <Text style={styles.notes}>{event.notes}</Text> : null}
      <View style={styles.actions}>
        <Pressable
          style={[styles.actionButton, styles.edit]}
          onPress={(pressEvent) => {
            pressEvent.stopPropagation?.();
            onEdit(event);
          }}
        >
          <Text style={styles.actionText}>Sửa</Text>
        </Pressable>
        <Pressable
          style={[styles.actionButton, styles.delete]}
          onPress={(pressEvent) => {
            pressEvent.stopPropagation?.();
            onDelete(event.id);
          }}
        >
          <Text style={styles.actionText}>Xóa</Text>
        </Pressable>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#1A237E',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3
  },
  completed: {
    opacity: 0.6
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: '#90A4AE'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0A2342'
  },
  category: {
    fontSize: 13,
    fontWeight: '500',
    color: '#2E86DE'
  },
  meta: {
    fontSize: 14,
    color: '#4F5B62',
    marginBottom: 4
  },
  location: {
    fontSize: 14,
    color: '#1B5E20',
    marginBottom: 4
  },
  notes: {
    fontSize: 13,
    color: '#37474F',
    marginBottom: 12
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8
  },
  actionButton: {
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 12
  },
  edit: {
    backgroundColor: '#E8F4FD'
  },
  delete: {
    backgroundColor: '#FFEBEE'
  },
  actionText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#0A2342'
  }
});
