import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView } from 'react-native';

const notifications = [
  {
    id: '1',
    emoji: '✔️',
    background: '#e6f0ff',
    title: 'Bước 1 Xác định nhu cầu khách hàng',
    content: 'Vũ Văn Hoàng sắp đến hạn lúc 01/08/2020 9:00',
    date: '20/08/2020, 06:00',
  },
  {
    id: '2',
    emoji: '🧑',
    background: '#fff',
    title: 'Bạn có khách hàng mới!',
    content: 'Chúc mừng bạn, bạn có khách hàng mới. Hãy mau chóng liên lạc ngay.',
    date: '20/08/2020, 06:00',
  },
  {
    id: '3',
    emoji: '👥',
    background: '#e6f0ff',
    title: 'Khách hàng được chia sẻ bị trùng',
    content: 'Rất tiếc, khách hàng được chia sẻ đã tồn tại trên hệ thống.',
    date: '20/08/2020, 06:00',
  },
  {
    id: '4',
    emoji: '✔️',
    background: '#fff',
    title: 'Công việc sắp đến hạn trong hôm nay',
    content: 'Bạn có 17 công việc sắp đến hạn trong hôm nay.',
    date: '20/08/2020, 06:00',
  },
];

export default function App() {
  const renderItem = ({ item }) => (
    <View style={[styles.item, { backgroundColor: item.background }]}>
      <Text style={styles.emoji}>{item.emoji}</Text>

      <View style={styles.textBlock}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.content}>{item.content}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.page}>
      <Text style={styles.header}>Thông báo</Text>

      <FlatList
        data={notifications}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#f3f6fa',
    paddingHorizontal: 20,
  },
  header: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    marginVertical: 20,
  },

  item: {
    flexDirection: 'row',
    padding: 18,
    borderRadius: 10,
    marginBottom: 14,
    alignItems: 'flex-start',
  },
  emoji: {
    fontSize: 30,
    marginRight: 15,
    marginTop: 3,
  },
  textBlock: {
    flex: 1,
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  content: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
    lineHeight: 20,
  },
  date: {
    fontSize: 12,
    color: '#999',
  },
});
