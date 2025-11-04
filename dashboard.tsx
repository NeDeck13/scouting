import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// --- Tipos TypeScript ---
type DatoResumen = {
  delta: boolean;
  califValor: number;
  nombre: string;
  masInfo: string;
};

type DatoOpcion = {
  numero: number;
  nombre: string;
  califValor: number;
  masInfo: string;
  delta: boolean;
};

// --- Componente de Estrellas Interactivas ---
const StarRating: React.FC<{ rating: number; setRating: (r: number) => void }> = ({
  rating,
  setRating,
}) => {
  return (
    <View style={styles.califContainer}>
      {[1, 2, 3, 4, 5].map((star) => (
        <TouchableOpacity key={star} onPress={() => setRating(star)}>
          <Text
            style={[
              styles.star,
              { color: star <= rating ? "#ffa500" : "#ccc" },
            ]}
          >
            ★
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

// --- Tablas ---
const TablaResumen: React.FC<{ datos?: DatoResumen[] }> = ({ datos = [] }) => {
  const [ratings, setRatings] = useState<number[]>(datos.map((d) => d.califValor));

  return (
    <View style={styles.tablaContainer}>
      <Text style={styles.tablaTitle}>Mejores Equipos</Text>
      <ScrollView horizontal>
        <View>
          <View style={styles.tableRow}>
            <Text style={[styles.tableHeader, { width: 120 }]}>Número</Text>
            <Text style={[styles.tableHeader, { width: 100 }]}>Nombre</Text>
            <Text style={[styles.tableHeader, { width: 120 }]}>Calificación</Text>
            <Text style={[styles.tableHeader, { width: 80 }]}>Más</Text>
          </View>

          {datos.map((item, index) => (
            <View key={`${item.nombre}-${index}`} style={styles.tableRow}>
              <Text style={[styles.tableCell, { width: 120 }]}>0000</Text>
              <Text style={[styles.tableCell, { width: 100 }]}>{item.nombre}</Text>

              {/* Calificación editable */}
              <View style={[styles.tableCell, { width: 120 }]}>
                <StarRating
                  rating={ratings[index]}
                  setRating={(newRating) => {
                    const newRatings = [...ratings];
                    newRatings[index] = newRating;
                    setRatings(newRatings);
                  }}
                />
              </View>

              <TouchableOpacity
                style={[styles.masButton, { width: 80 }]}
                onPress={() =>
                  Alert.alert(item.nombre, item.masInfo || "No hay información adicional")
                }
              >
                <Text style={styles.masButtonText}>Ver más</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const TablaOpciones: React.FC<{ datos?: DatoOpcion[] }> = ({ datos = [] }) => {
  const [ratings, setRatings] = useState<number[]>(datos.map((d) => d.califValor));

  return (
    <View style={styles.tablaContainer}>
      <Text style={styles.tablaTitle}>Otros Equipos</Text>
      <ScrollView horizontal>
        <View>
          <View style={styles.tableRow}>
            <Text style={[styles.tableHeader, { width: 60 }]}>Número</Text>
            <Text style={[styles.tableHeader, { width: 100 }]}>Nombre</Text>
            <Text style={[styles.tableHeader, { width: 120 }]}>Calificación</Text>
            <Text style={[styles.tableHeader, { width: 80 }]}>Más</Text>
          </View>

          {datos.map((item, index) => (
            <View key={`${item.nombre}-${index}`} style={styles.tableRow}>
              <Text style={[styles.tableCell, { width: 60 }]}>0000</Text>
              <Text style={[styles.tableCell, { width: 100 }]}>{item.nombre}</Text>

              {/* Calificación editable */}
              <View style={[styles.tableCell, { width: 120 }]}>
                <StarRating
                  rating={ratings[index]}
                  setRating={(newRating) => {
                    const newRatings = [...ratings];
                    newRatings[index] = newRating;
                    setRatings(newRatings);
                  }}
                />
              </View>

              <TouchableOpacity
                style={[styles.masButton, { width: 80 }]}
                onPress={() =>
                  Alert.alert(item.nombre, item.masInfo || "No hay información adicional")
                }
              >
                <Text style={styles.masButtonText}>Ver más</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

// --- Dashboard Principal ---
const DashboardScreen: React.FC = () => {
  const datosResumen: DatoResumen[] = [
    { delta: true, califValor: 5, nombre: "Opción A", masInfo: "Muy fuerte en estrategia" },
    { delta: true, califValor: 4, nombre: "Opción B", masInfo: "Destaca en rapidez" },
    { delta: true, califValor: 5, nombre: "Opción C", masInfo: "Gran coordinación en equipo" },
    { delta: true, califValor: 4, nombre: "Opción D", masInfo: "Innovador diseño" },
    { delta: true, califValor: 5, nombre: "Opción E", masInfo: "Constante en competencias" },
  ];

  const datosOpciones: DatoOpcion[] = [
    { numero: 1, nombre: "Ítem 1", califValor: 5, masInfo: "Enfocado en velocidad", delta: true },
    { numero: 2, nombre: "Ítem 2", califValor: 4, masInfo: "Precisión alta", delta: true },
    { numero: 3, nombre: "Ítem 3", califValor: 5, masInfo: "Buena estrategia", delta: false },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Dashboard de Calificaciones</Text>
      <TablaResumen datos={datosResumen} />
      <View style={styles.separator} />
      <TablaOpciones datos={datosOpciones} />
    </ScrollView>
  );
};

export default DashboardScreen;

// --- Estilos ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F2EB",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#3E2723",
    textAlign: "center",
    marginBottom: 20,
  },
  separator: {
    height: 1,
    backgroundColor: "#ccc",
    marginVertical: 20,
  },
  tablaContainer: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  tablaTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#555",
    marginBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: "#ccc",
    paddingBottom: 10,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingVertical: 8,
  },
  tableHeader: {
    fontWeight: "bold",
    color: "#333",
    fontSize: 12,
    textTransform: "uppercase",
  },
  tableCell: {
    paddingVertical: 2,
    paddingHorizontal: 4,
  },
  califContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  star: {
    fontSize: 20,
    marginHorizontal: 2,
  },
  masButton: {
    backgroundColor: "#6F4E37",
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  masButtonText: {
    color: "white",
    fontWeight: "bold",
  },
});
