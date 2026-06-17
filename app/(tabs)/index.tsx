import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, SafeAreaView, FlatList, StatusBar } from 'react-native';

// Експортуємо функції перевірки для тестів (залишаємо логіку недоторканою)
export const validateFirstName = (name: string): boolean => name.trim().length > 0;
export const validateLastName = (name: string): boolean => name.trim().length > 0;

interface NewsItem {
  id: string;
  title: string;
  category: string;
  content: string;
  time: string;
}

// Нові унікальні новини зі світу IT на 2026 рік
const ALTERNATIVE_NEWS: NewsItem[] = [
  {
    id: 'news_01',
    title: 'Нейромережі повністю інтегрували в Expo CLI',
    category: 'Технології',
    content: 'Нові інструменти автогенерації інтерфейсів дозволяють створювати базову розмітку екранів за допомогою голосових команд прямо під час дебагу.',
    time: '2 години тому',
  },
  {
    id: 'news_02',
    title: 'Кібербезпека: новий протокол шифрування APK',
    category: 'Безпека',
    content: 'Зафіксовано масове оновлення систем захисту мобільних ОС. Розробникам рекомендують переходити на посилені цифрові ключі підпису для захисту від декомпіляції.',
    time: 'Сьогодні',
  },
  {
    id: 'news_03',
    title: 'Глобальний збій хмарних серверів збірки',
    category: 'Події',
    content: 'Через планові технічні роботи на серверах віддаленого компілювання час очікування в черзі EAS Build тимчасово збільшився. Розробники зберігають спокій.',
    time: 'Вчора',
  },
];

// Екран новин у стилі темно-кібернетичної стрічки
function NewsScreen() {
  const renderItem = ({ item }: { item: NewsItem }) => (
    <View style={styles.darkNewsCard}>
      <View style={styles.categoryBadge}>
        <Text style={styles.categoryText}>{item.category}</Text>
      </View>
      <Text style={styles.darkNewsTitle}>{item.title}</Text>
      <Text style={styles.darkNewsContent}>{item.content}</Text>
      <Text style={styles.darkNewsTime}>{item.time}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.darkContainer}>
      <StatusBar barStyle="light-content" />
      <View style={styles.darkHeader}>
        <Text style={styles.darkHeaderTitle}>ГОРЯЧІ НОВИНИ</Text>
        <View style={styles.underLine} />
      </View>
      <FlatList
        data={ALTERNATIVE_NEWS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 20 }}
      />
    </SafeAreaView>
  );
}

// Головний екран авторизації (Темний мінімалізм)
export default function HomeScreen() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isAuth, setIsAuth] = useState(false);

  const handleSignIn = (): void => {
    if (!validateFirstName(firstName)) {
      setErrorMsg('Помилка: Заповніть поле імені!');
    } else if (!validateLastName(lastName)) {
      setErrorMsg('Помилка: Заповніть поле прізвища!');
    } else {
      setErrorMsg('');
      setIsAuth(true);
    }
  };

  if (isAuth) {
    return <NewsScreen />;
  }

  return (
    <SafeAreaView style={styles.darkContainer}>
      <StatusBar barStyle="light-content" />
      <View style={styles.cyberForm}>
        <Text style={styles.cyberTitle}>ВХІД У СИСТЕМУ</Text>
        <Text style={styles.cyberSubtitle}>Лабораторна робота №6 (В9)</Text>

        <TextInput
          style={styles.cyberInput}
          placeholder="Ім'я розробника"
          placeholderTextColor="#64748b"
          onChangeText={setFirstName}
          value={firstName}
        />

        <TextInput
          style={styles.cyberInput}
          placeholder="Прізвище розробника"
          placeholderTextColor="#64748b"
          onChangeText={setLastName}
          value={lastName}
        />

        <TouchableOpacity style={styles.cyberButton} onPress={handleSignIn}>
          <Text style={styles.cyberButtonText}>АВТОРИЗУВАТИСЬ</Text>
        </TouchableOpacity>

        {errorMsg ? (
          <Text style={styles.cyberError}>{errorMsg}</Text>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Загальні стилі для темної теми
  darkContainer: {
    flex: 1,
    backgroundColor: '#0f172a', // Глибокий темно-синій/вугільний колір
    justifyContent: 'center',
  },

  // Стилі форми входу
  cyberForm: {
    padding: 30,
    marginHorizontal: 20,
    backgroundColor: '#1e293b',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  cyberTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#38bdf8', // Неоново-блакитний акцент
    textAlign: 'center',
    letterSpacing: 1.5,
    marginBottom: 5,
  },
  cyberSubtitle: {
    fontSize: 13,
    color: '#94a3b8',
    textAlign: 'center',
    marginBottom: 30,
  },
  cyberInput: {
    backgroundColor: '#0f172a',
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    color: '#f8fafc',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#475569',
  },
  cyberButton: {
    backgroundColor: '#38bdf8',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  cyberButtonText: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  cyberError: {
    marginTop: 15,
    color: '#f87171',
    textAlign: 'center',
    fontWeight: '600',
  },

  // Стилі екрану новин
  darkHeader: {
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 10,
    backgroundColor: '#1e293b',
  },
  darkHeaderTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#f8fafc',
    letterSpacing: 2,
  },
  underLine: {
    width: 60,
    height: 3,
    backgroundColor: '#38bdf8',
    marginTop: 8,
    borderRadius: 2,
  },
  darkNewsCard: {
    backgroundColor: '#1e293b',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#38bdf8', // Яскрава лінія збоку картки
  },
  categoryBadge: {
    backgroundColor: '#0f172a',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  categoryText: {
    color: '#38bdf8',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  darkNewsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f8fafc',
    marginBottom: 8,
  },
  darkNewsContent: {
    fontSize: 14,
    color: '#94a3b8',
    lineHeight: 22,
    marginBottom: 12,
  },
  darkNewsTime: {
    fontSize: 11,
    color: '#64748b',
    textAlign: 'right',
  },
});