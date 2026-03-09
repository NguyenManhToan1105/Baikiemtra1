import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

export default function ScanScreen({ navigation }) {
  return (
    <View style={styles.container}>

      {/* ===== NÚT BACK ===== */}
      <TouchableOpacity 
        style={styles.backBtn}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>{"<"}</Text>
      </TouchableOpacity>


      {/* ===== KHU VỰC TRUNG TÂM (CHAI + KHUNG SCAN) ===== */}
      <View style={styles.centerArea}>

        {/* ===== ẢNH CHAI NƯỚC ===== */}
        <Image
          source={require("../image/glass-bottle-mockups-for-food-and-beverage-packaging-cover 1.png")}
          style={styles.bottle}
        />

        {/* ===== KHUNG SCAN (NHỎ HƠN CHAI) ===== */}
        <View style={styles.scanFrame}>

          {/* 4 góc scan */}
          <View style={[styles.corner, styles.topLeft]} />
          <View style={[styles.corner, styles.topRight]} />
          <View style={[styles.corner, styles.bottomLeft]} />
          <View style={[styles.corner, styles.bottomRight]} />

        </View>
      </View>


      {/* ===== CARD THÔNG TIN SẢN PHẨM ===== */}
      <View style={styles.bottomCard}>

        {/* ảnh nhỏ sản phẩm */}
        <Image
          source={require("../image/glass-bottle-mockups-for-food-and-beverage-packaging-cover 1.png")}
          style={styles.smallImg}
        />

        {/* thông tin */}
        <View style={{ flex: 1 }}>
          <Text style={styles.brand}>Lauren's</Text>
          <Text style={styles.name}>Orange Juice</Text>
        </View>

        {/* nút add */}
        <TouchableOpacity style={styles.addBtn}>
          <Text style={styles.plus}>+</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}


const styles = StyleSheet.create({

  /* ===== CONTAINER CHÍNH ===== */
  container: {
    flex: 1,
    backgroundColor: "#E6D8C6",
    alignItems: "center"
  },

  /* ===== NÚT BACK ===== */
  backBtn: {
    position: "absolute",
    top: 60,
    left: 20,
    backgroundColor: "#ddd",
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10
  },

  backText: {
    fontSize: 22,
    fontWeight: "bold"
  },

  /* ===== KHU VỰC GIỮA MÀN HÌNH ===== */
  centerArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },

  /* ===== CHAI NƯỚC (LỚN HƠN KHUNG SCAN) ===== */
  bottle: {
    width: 500,
    height: 700,
    resizeMode: "contain"
  },

  /* ===== KHUNG SCAN (NHỎ HƠN CHAI) ===== */
  scanFrame: {
    position: "absolute",
    width: 200,
    height: 260,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.5)"
  },

  /* ===== GÓC KHUNG SCAN ===== */
  corner: {
    position: "absolute",
    width: 50,
    height: 50,
    borderColor: "white"
  },

  topLeft: {
    top: -2,
    left: -2,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderTopLeftRadius: 20
  },

  topRight: {
    top: -2,
    right: -2,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderTopRightRadius: 20
  },

  bottomLeft: {
    bottom: -2,
    left: -2,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderBottomLeftRadius: 20
  },

  bottomRight: {
    bottom: -2,
    right: -2,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderBottomRightRadius: 20
  },

  /* ===== CARD SẢN PHẨM DƯỚI ===== */
  bottomCard: {
    position: "absolute",
    bottom: 40,
    left: 20,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 15,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5
  },

  /* ===== ẢNH NHỎ ===== */
  smallImg: {
    width: 45,
    height: 45,
    marginRight: 10,
    borderRadius: 10
  },

  /* ===== TEXT BRAND ===== */
  brand: {
    color: "gray",
    fontSize: 12
  },

  /* ===== TÊN SẢN PHẨM ===== */
  name: {
    fontSize: 18,
    fontWeight: "bold"
  },

  /* ===== NÚT ADD ===== */
  addBtn: {
    width: 45,
    height: 45,
    backgroundColor: "#4F63F6",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center"
  },

  plus: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold"
  }

});