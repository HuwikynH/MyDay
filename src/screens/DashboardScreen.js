import React, { useMemo, useState } from 'react';
import { ActivityIndicator, SectionList, StyleSheet, Text, View } from 'react-native';
import { EventCard } from '../components/EventCard';
import { EventForm } from '../components/EventForm';
import { MetricCard } from '../components/MetricCard';
import { useScheduleContext } from '../context/ScheduleContext';
import { getHumanDateLabel } from '../utils/schedule';

const renderSectionHeader = ({ section: { title } }) => (
  <Text style={styles.sectionTitle}>{title}</Text>
);

export const DashboardScreen = () => {
  const { isReady, groupedEvents, metrics, addEvent, updateEvent, removeEvent, toggleComplete } = useScheduleContext();
  const [formVisible, setFormVisible] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const sections = useMemo(() => {
    return Object.keys(groupedEvents)
      .sort()
      .map((date) => ({
        title: getHumanDateLabel(date),
        data: groupedEvents[date]
      }));
  }, [groupedEvents]);

  const handleAdd = () => {
    setEditingEvent(null);
    setFormVisible(true);
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setFormVisible(true);
  };

  const handleSubmit = (values, eventId) => {
    if (eventId) {
      updateEvent(eventId, values);
    } else {
      addEvent(values);
    }
    setFormVisible(false);
  };

  const handleDelete = (id) => {
    removeEvent(id);
  };

  if (!isReady) {
    return (
      <View style={[styles.container, styles.loading]}>
        <ActivityIndicator size="large" color="#2E86DE" />
        <Text style={styles.loadingText}>Đang tải lịch trình...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.title}>MyDay</Text>
        <Text style={styles.subtitle}>Quản lý lịch làm việc và cân bằng cuộc sống dễ dàng hơn.</Text>
      </View>
      <View style={styles.metricsRow}>
        <MetricCard label="Tổng lịch" value={metrics.totalEvents} accent="#2E86DE" />
        <MetricCard label="Sắp diễn ra" value={metrics.upcomingCount} accent="#20A4F3" />
        <MetricCard
          label="Thời gian tập trung"
          value={`${Math.round((metrics.totalFocusMinutes / 60) * 10) / 10}h`}
          accent="#4CAF50"
        />
      </View>
      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>Lịch trình</Text>
        <Text style={styles.addButton} onPress={handleAdd}>
          + Thêm mới
        </Text>
      </View>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EventCard event={item} onToggle={toggleComplete} onEdit={handleEdit} onDelete={handleDelete} />
        )}
        renderSectionHeader={renderSectionHeader}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>Chưa có lịch trình. Hãy thêm sự kiện đầu tiên!</Text>}
      />
      <EventForm
        visible={formVisible}
        event={editingEvent}
        onClose={() => setFormVisible(false)}
        onSubmit={handleSubmit}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD',
    paddingTop: 60,
    paddingHorizontal: 20
  },
  loading: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12
  },
  loadingText: {
    fontSize: 16,
    color: '#2F3B52'
  },
  hero: {
    marginBottom: 24
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0A2342',
    marginBottom: 8
  },
  subtitle: {
    fontSize: 16,
    color: '#37474F'
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12
  },
  listTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0A2342'
  },
  addButton: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2E86DE'
  },
  list: {
    paddingBottom: 120
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginVertical: 12,
    color: '#2F3B52'
  },
  empty: {
    fontSize: 16,
    color: '#546E7A',
    marginTop: 40,
    textAlign: 'center'
  }
});
