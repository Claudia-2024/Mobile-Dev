import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Button, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ListItem({ task }) {
  const [modalVisisble, setModalVisisble] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const handlePress = () => {
    setIsChecked(!isChecked);
  };

  return (
    <View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisisble}
        onRequestClose={() => {
          setModalVisisble(!modalVisisble);
        }}
      >
        <SafeAreaView>
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <Text>{task.content}</Text>
              <View style={styles.centeredView}>
                <Button title="Share" />
                <Button title="Update" />
                <Button title="delete" />
              </View>
            </View>
          </View>
        </SafeAreaView>
      </Modal>
      <Pressable onPress={() => setModalVisisble(true)}>
        <View
          style={{
            backgroundColor: isChecked ? "green" : "white",
            borderBottomWidth: 1,
            padding: 16,
            flexDirection: "row",
            gap: 20,
          }}
        >
          <Pressable onPress={handlePress}>
            <Ionicons
              name={isChecked ? "checkbox-outline" : "square-outline"}
              size={26}
            ></Ionicons>
          </Pressable>
          <Text>{task.title}</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  centeredView: {
    justifyContent: "space-evenly",
    flexDirection: "row",
    gap: 20,
    marginTop: 20,
  },
  color: {},
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    // shadowColor: "#000",
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 4,
    elevation: 5,
  },
});
