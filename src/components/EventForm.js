import React, { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const createDefaultForm = () => ({
  title: '',
  date: new Date().toISOString().slice(0, 10),
  startTime: '09:00',
  endTime: '10:00',
  location: '',
  notes: '',
  category: 'General'
});

export const EventForm = ({ visible, event, onClose, onSubmit }) => {
  const [form, setForm] = useState(createDefaultForm);

  useEffect(() => {
    if (event) {
      setForm({
        ...event,
        date: event.date.slice(0, 10)
      });
    } else {
      setForm(createDefaultForm());
    }
  }, [event, visible]);

  const handleChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSave = () => {
    const payload = {
      ...form,
      date: new Date(form.date).toISOString()
    };

    onSubmit(payload, event?.id);
  };

  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.heading}>{event ? 'Cập nhật lịch hẹn' : 'Thêm lịch hẹn'}</Text>
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scrollContent}>
            <Text style={styles.label}>Tiêu đề</Text>
            <TextInput
              style={styles.input}
              placeholder="Tên công việc hoặc sự kiện"
              value={form.title}
              onChangeText={(value) => handleChange('title', value)}
            />
            <Text style={styles.label}>Ngày</Text>
            <TextInput
              style={styles.input}
              placeholder="yyyy-mm-dd"
              value={form.date}
              onChangeText={(value) => handleChange('date', value)}
            />
            <View style={styles.row}>
              <View style={styles.column}>
                <Text style={styles.label}>Bắt đầu</Text>
                <TextInput
                  style={styles.input}
                  placeholder="HH:MM"
                  value={form.startTime}
                  onChangeText={(value) => handleChange('startTime', value)}
                />
              </View>
              <View style={styles.column}>
                <Text style={styles.label}>Kết thúc</Text>
                <TextInput
                  style={styles.input}
                  placeholder="HH:MM"
                  value={form.endTime}
                  onChangeText={(value) => handleChange('endTime', value)}
                />
              </View>
            </View>
            <Text style={styles.label}>Địa điểm</Text>
            <TextInput
              style={styles.input}
              placeholder="VD: Phòng họp, online, ..."
              value={form.location}
              onChangeText={(value) => handleChange('location', value)}
            />
            <Text style={styles.label}>Nhóm công việc</Text>
            <TextInput
              style={styles.input}
              placeholder="Công việc, cá nhân, sức khỏe..."
              value={form.category}
              onChangeText={(value) => handleChange('category', value)}
            />
            <Text style={styles.label}>Ghi chú</Text>
            <TextInput
              style={[styles.input, styles.multiline]}
              placeholder="Nội dung chi tiết"
              multiline
              value={form.notes}
              onChangeText={(value) => handleChange('notes', value)}
            />
          </ScrollView>
          <View style={styles.footer}>
            <Pressable style={[styles.button, styles.cancel]} onPress={onClose}>
              <Text style={styles.buttonText}>Hủy</Text>
            </Pressable>
            <Pressable style={[styles.button, styles.save]} onPress={handleSave}>
              <Text style={[styles.buttonText, styles.saveText]}>Lưu</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(10, 35, 66, 0.6)',
    justifyContent: 'center',
    padding: 16
  },
  container: {
    backgroundColor: '#F9FAFB',
    borderRadius: 24,
    padding: 20,
    maxHeight: '90%',
    width: '100%'
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    color: '#0A2342'
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
    color: '#546E7A'
  },
  scrollContent: {
    paddingBottom: 12
  },
  input: {
    borderWidth: 1,
    borderColor: '#CFD8DC',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#ffffff',
    color: '#102027'
  },
  multiline: {
    height: 80,
    textAlignVertical: 'top'
  },
  row: {
    flexDirection: 'row',
    gap: 12
  },
  column: {
    flex: 1
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 12
  },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12
  },
  cancel: {
    backgroundColor: '#ECEFF1'
  },
  save: {
    backgroundColor: '#2E86DE'
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#455A64'
  },
  saveText: {
    color: '#ffffff'
  }
});
