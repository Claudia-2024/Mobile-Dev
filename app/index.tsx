import TaskItem from "@/components/TaskItem";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const List = [
  {
    id: 1,
    title: "Make Breakfast",
    content: "First thing to do is to make breakfast",
  },
  {
    id: 2,
    title: "Brush Teeth",
    content: "Never forget to brush your teeth, it is very important",
  },
  {
    id: 3,
    title: "Take a shower",
    content: "Take a shower to freshen up and have a fresh start",
  },
  {
    id: 4,
    title: "Eat Breakfast",
    content: "Always eat in the morning because a hungry man is an angry man",
  },
];

export default function Index() {
  return (
    <SafeAreaView>
      <View style={styles.title}>
        <Text>To Do List</Text>
      </View>
      <View style={styles.operation}>
        <TextInput placeholder="Enter a new task" style={styles.input} />
        <Button title="Add Task" />
      </View>
      <View style={styles.seperator}>
        <FlatList
          data={List}
          renderItem={({ item }) => <TaskItem task={item} />}
          keyExtractor={(item) => item.content}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    width: 160,
  },
  modal: {
    // alignSelf: "center",
  },
  operation: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    height: 40,
  },
  seperator: {
    marginTop: 40,
  },
  title: {
    justifyContent: "center",
    alignItems: "center",
  },
});
