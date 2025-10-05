import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Detalle() {
  const { nombre, descripcion, precio } = useLocalSearchParams();
  const [stock, setStock] = useState(10);

  // Imagen por defecto si no viene desde la otra pantalla
  const imagenDefault = require("../assets/images/descargapp.jpg");

  return (
    <View style={styles.container}>
      <Image source={imagenDefault} style={styles.imagen} />

      <View style={styles.infoBox}>
        <Text style={styles.titulo}>{nombre}</Text>
        <Text style={styles.descripcion}>{descripcion}</Text>
        <Text style={styles.precio}>${precio}</Text>

        <View style={styles.stockBox}>
          <Text style={styles.stock}>Stock disponible: {stock}</Text>
          <Text style={styles.estrellas}>⭐️⭐️⭐️⭐️☆ (4.0)</Text>

        </View>

        <View style={styles.botones}>
          <TouchableOpacity style={styles.botonAgregar} onPress={() => setStock(stock + 1)}>
            <Text style={styles.textoBoton}>➕ Agregar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botonEliminar}
            onPress={() => stock > 0 && setStock(stock - 1)}
          >
            <Text style={styles.textoBoton}>➖ Eliminar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  imagen: {
    width: 250,
    height: 200,
    borderRadius: 15,
    marginBottom: 20,
    resizeMode: "contain",
  },
  infoBox: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    width: "90%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 4,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
    textAlign: "center",
    marginBottom: 10,
  },
  descripcion: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginBottom: 10,
  },
  precio: {
    fontSize: 22,
    color: "#28a745",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
  },
  stockBox: {
    backgroundColor: "#e8f5e9",
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
  },
  stock: {
    fontSize: 18,
    color: "#2e7d32",
    textAlign: "center",
  },
  botones: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  botonAgregar: {
    backgroundColor: "#007bff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  botonEliminar: {
    backgroundColor: "#dc3545",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  textoBoton: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
