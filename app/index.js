import { Link } from "expo-router";
import { useState } from "react";
import { Dimensions, FlatList, Image, ImageBackground, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";


const { width } = Dimensions.get("window");

const tenisList = [
  { id: 1, nombre: "Nike Air Max", descripcion: "Comodidad y estilo clásico", precio: 2500, imagen: require('../assets/images/descargaasd.jpg') },
  { id: 2, nombre: "Adidas Ultraboost", descripcion: "Amortiguación y rendimiento", precio: 3000, imagen: require('../assets/images/descargapp.jpg') },
  { id: 3, nombre: "Puma RS-X", descripcion: "Diseño moderno y colorido", precio: 2200, imagen: require('../assets/images/descargazzz.jpg') },
  { id: 4, nombre: "Reebok Classic", descripcion: "Estilo retro y gran comodidad", precio: 2100, imagen: require('../assets/images/descargamxmcmcmsdmds.jpg') },
  { id: 5, nombre: "New Balance 574", descripcion: "Diseño icónico con amortiguación", precio: 2700, imagen: require('../assets/images/imagesasdaw.jpg') },
  { id: 6, nombre: "Converse Chuck Taylor", descripcion: "El clásico de siempre", precio: 1900, imagen: require('../assets/images/imagesasd.jpg') },
  { id: 7, nombre: "Jordan 1 Retro", descripcion: "Inspirado en la leyenda", precio: 4500, imagen: require('../assets/images/imagesasd.jpg') },
  { id: 8, nombre: "Under Armour HOVR", descripcion: "Amortiguación inteligente", precio: 2800, imagen: require('../assets/images/imagesasd.jpg') },
  { id: 9, nombre: "Nike Air Zoom", descripcion: "Versión ligera y veloz", precio: 2600, imagen: require('../assets/images/descargaasd.jpg') },
  { id: 10, nombre: "Adidas NMD R1", descripcion: "Estilo urbano y moderno", precio: 3100, imagen: require('../assets/images/descargapp.jpg') },
  { id: 11, nombre: "Puma Future Rider", descripcion: "Diseño retro con colores vivos", precio: 2300, imagen: require('../assets/images/descargazzz.jpg') },
  { id: 12, nombre: "Reebok Nano X", descripcion: "Perfecto para entrenamiento", precio: 2500, imagen: require('../assets/images/descargamxmcmcmsdmds.jpg') },
  { id: 13, nombre: "New Balance 997", descripcion: "Comodidad premium para el día a día", precio: 2800, imagen: require('../assets/images/imagesasdaw.jpg') },
  { id: 14, nombre: "Converse Run Star", descripcion: "Una versión moderna del clásico", precio: 2100, imagen: require('../assets/images/imagesasd.jpg') },
  { id: 15, nombre: "Jordan 4 Flight", descripcion: "Diseño icónico y alto rendimiento", precio: 4800, imagen: require('../assets/images/imagesasd.jpg') },
  { id: 16, nombre: "Under Armour Flow", descripcion: "Ligereza extrema y confort total", precio: 2900, imagen: require('../assets/images/imagesasd.jpg') },
];
export default function Index() {

 const [busqueda, setBusqueda] = useState("");


  return (
    <ImageBackground
      source={require("../assets/images/found.jpg")} // 👈 Coloca aquí tu imagen de fondo
      style={styles.fondo}
      resizeMode="cover"
    >
      <View style={styles.overlay}> 
        <Text style={styles.titulo}>👟 Catálogo de Sneakers</Text>
        <TextInput
            placeholder="🔎 Buscar tenis..."
            style={styles.buscador}
            value={busqueda}
            onChangeText={setBusqueda}
          />


        <FlatList
          data={tenisList}
          numColumns={2}
          keyExtractor={(item) => item.id.toString()}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <Link
              href={{
                pathname: '/detalles',
                params: { nombre: item.nombre, descripcion: item.descripcion, precio: item.precio },
              }}
              asChild
            >
              <TouchableOpacity style={styles.card}>
                <Image source={item.imagen} style={styles.imagen} />
                <Text style={styles.nombre}>{item.nombre}</Text>
                <Text style={styles.precio}>${item.precio}</Text>
              </TouchableOpacity>
            </Link>
          )}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  buscador: {
  backgroundColor: "#fff",
  borderRadius: 10,
  paddingHorizontal: 15,
  paddingVertical: 8,
  fontSize: 16,
  marginBottom: 20,
  borderWidth: 1,
  borderColor: "#8cd8e5ff",
},

  fondo: {
    flex: 1,
    justifyContent: "center",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(104, 100, 100, 0.07", // 👈 capa translúcida encima del fondo
    paddingTop: 50,
    paddingHorizontal: 15,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#222",
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    alignItems: "center",
    width: width / 2 - 25,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  imagen: {
    width: 130,
    height: 90,
    borderRadius: 10,
    marginBottom: 10,
    resizeMode: "cover",
  },
  nombre: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
  },
  precio: {
    fontSize: 14,
    color: "#28a745",
    marginTop: 5,
    fontWeight: "bold",
  },
});
