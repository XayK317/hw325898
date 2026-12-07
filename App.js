import { useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function App() {
  const [taskText, setTaskText] = useState('');
  const [tasks, setTasks] = useState([]);
  const nextId = useRef(0);

  function addTask() {
    const text = taskText.trim();
    if (!text) return;

    const id = String(nextId.current++);
    setTasks((currentTasks) => [...currentTasks, { id, text }]);
    setTaskText('');
  }

  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>To-Do List</Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>NEW TASK</Text>
            <View style={styles.inputRow}>
              <TextInput
                accessibilityLabel="New task"
                style={styles.input}
                placeholder="What needs to be done?"
                placeholderTextColor="#8a9693"
                value={taskText}
                onChangeText={setTaskText}
                onSubmitEditing={addTask}
                returnKeyType="done"
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Add task"
                disabled={!taskText.trim()}
                onPress={addTask}
                style={({ pressed }) => [
                  styles.addButton,
                  !taskText.trim() && styles.addButtonDisabled,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.addButtonText}>Add</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.listHeading}>
            <Text style={styles.listTitle}>Your tasks</Text>
            <Text style={styles.count}>{tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}</Text>
          </View>

          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Text style={styles.emptyTitle}>A fresh start.</Text>
                <Text style={styles.emptyText}>Your list is empty.</Text>
              </View>
            }
            renderItem={({ item }) => (
              <View style={styles.taskCard}>
                <Text style={styles.taskText}>{item.text}</Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Delete ${item.text}`}
                  onPress={() => deleteTask(item.id)}
                  style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}
                >
                  <Text style={styles.deleteText}>Delete</Text>
                </Pressable>
              </View>
            )}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f7f8fa' },
  container: { flex: 1, paddingTop: Platform.OS === 'android' ? 36 : 0 },
  content: { flex: 1, width: '100%', maxWidth: 620, alignSelf: 'center', paddingHorizontal: 24 },
  header: { paddingTop: 36, paddingBottom: 28 },
  title: { color: '#252a30', fontSize: 28, fontWeight: '700' },
  form: { marginBottom: 32 },
  label: { color: '#606971', fontSize: 12, fontWeight: '700', marginBottom: 10 },
  inputRow: { flexDirection: 'row', gap: 10 },
  input: { flex: 1, minWidth: 0, height: 56, backgroundColor: '#fff', borderColor: '#dce0e4', borderWidth: 1, borderRadius: 6, paddingHorizontal: 16, fontSize: 16, color: '#252a30' },
  addButton: { height: 56, minWidth: 76, alignItems: 'center', justifyContent: 'center', backgroundColor: '#356d60', borderRadius: 6, paddingHorizontal: 20 },
  addButtonDisabled: { opacity: 0.5 },
  addButtonText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  pressed: { opacity: 0.7 },
  listHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  listTitle: { color: '#252a30', fontSize: 20, fontWeight: '700' },
  count: { color: '#758087', fontSize: 13 },
  listContent: { paddingBottom: 30, flexGrow: 1 },
  emptyState: { alignItems: 'center', paddingTop: 60 },
  emptyTitle: { color: '#56636b', fontSize: 18, fontWeight: '600' },
  emptyText: { color: '#818a90', fontSize: 14, marginTop: 6 },
  taskCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderWidth: 1, borderColor: '#e0e4e6', borderRadius: 6, padding: 16, marginBottom: 10, minHeight: 68 },
  taskText: { flex: 1, color: '#252a30', fontSize: 16, lineHeight: 22 },
  deleteButton: { paddingHorizontal: 8, paddingVertical: 10, marginLeft: 8 },
  deleteText: { color: '#aa6159', fontSize: 13, fontWeight: '600' },
});
