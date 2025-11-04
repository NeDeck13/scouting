import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const App: React.FC = () => {
  const [search, setSearch] = useState("");
  const [teamNumber, setTeamNumber] = useState("");
  const [matchNumber, setMatchNumber] = useState("");
  const [selectedRegional, setSelectedRegional] = useState("CDMX");
  const [robotRating, setRobotRating] = useState(0);
  const [driverRating, setDriverRating] = useState(0);
  const [generalRating, setGeneralRating] = useState(0);
  const [comment, setComment] = useState("");

  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);
  const [count4, setCount4] = useState(0);
  const [count5, setCount5] = useState(0);

  const [check1, setCheck1] = useState<"Sí" | "No" | null>(null);
  const [check2, setCheck2] = useState<"Sí" | "No" | null>(null);
  const [check3, setCheck3] = useState<"Sí" | "No" | null>(null);

  const regionales = ["CDMX", "Toluca", "Torreón"];

  const StarRating = ({
    rating,
    setRating,
  }: {
    rating: number;
    setRating: (r: number) => void;
  }) => (
    <View style={styles.starsRow}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Pressable key={i} onPress={() => setRating(i)}>
          <Ionicons
            name={i <= rating ? "star" : "star-outline"}
            size={30}
            color="#DDA15E"
          />
        </Pressable>
      ))}
    </View>
  );

  const CheckCircle = ({
    selected,
    label,
    onPress,
  }: {
    selected: boolean;
    label: string;
    onPress: () => void;
  }) => (
    <Pressable style={styles.checkOption} onPress={onPress}>
      <View
        style={[
          styles.circle,
          selected ? styles.circleSelected : styles.circleUnselected,
        ]}
      >
        {selected && <View style={styles.innerCircle} />}
      </View>
      <Text style={styles.checkLabel}>{label}</Text>
    </Pressable>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* TITULO PRINCIPAL */}
      <Text style={styles.header}>Match</Text>

      {/* 🔍 Buscador */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#5a3e36" style={styles.icon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* No. Equipo y No. Match */}
      <View style={styles.rowColumn}>
        <View style={styles.inputBlock}>
          <Text style={styles.label}>No. Equipo</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={teamNumber}
            onChangeText={setTeamNumber}
          />
        </View>
        <View style={styles.inputBlock}>
          <Text style={styles.label}>No. Match</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={matchNumber}
            onChangeText={setMatchNumber}
          />
        </View>
      </View>

      {/* Picker */}
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedRegional}
          style={styles.picker}
          onValueChange={(itemValue) => setSelectedRegional(itemValue)}
        >
          {regionales.map((r) => (
            <Picker.Item key={r} label={r} value={r} />
          ))}
        </Picker>
      </View>
<View style={styles.imageRow}>
        <Text style={styles.imageTitle}>¿Inicio?</Text>
        <View style={styles.checkContainer}>
          <CheckCircle label="Sí" selected={check3 === "Sí"} onPress={() => setCheck3("Sí")} />
          <CheckCircle label="No" selected={check3 === "No"} onPress={() => setCheck3("No")} />
        </View>
      </View>
      {/* Sección: Contadores de Imágenes */}
      <Text style={styles.sectionTitle}>Conteo de Puntos</Text>

    {/* Imagen 1 */}
<View style={styles.imageCounterRow}>
  <Pressable onPress={() => setCount1(count1 + 1)}>
    <Image source={require("../../assets/images/rp.jpg")} style={styles.counterImage} />
  </Pressable>
  <Text style={styles.counterLabel}>RP</Text>
  <Text style={styles.counterNumber}>{count1}</Text>
</View>
{/* Imagen 1.5 */}
<View style={styles.imageCounterRow}>
  <Pressable onPress={() => setCount4(count4 + 1)}>
    <Image source={require("../../assets/images/logroqr.jpg")} style={styles.counterImage} />
  </Pressable>
  <Text style={styles.counterLabel}>Logro QR</Text>
  <Text style={styles.counterNumber}>{count4}</Text>
</View>
{/* Imagen 2 */}
<View style={styles.imageCounterRow}>
  <Pressable onPress={() => setCount2(count2 + 1)}>
    <Image source={require("../../assets/images/sidentro.jpg")} style={styles.counterImage} />
  </Pressable>
  <Text style={styles.counterLabel}>Se quedo dentro</Text>
  <Text style={styles.counterNumber}>{count2}</Text>
</View>

{/* Imagen 3 */}
<View style={styles.imageCounterRow}>
  <Pressable onPress={() => setCount3(count3 + 1)}>
    <Image source={require("../../assets/images/solopaso.jpg")} style={styles.counterImage} />
  </Pressable>
  <Text style={styles.counterLabel}>paso pero no se quedo</Text>
  <Text style={styles.counterNumber}>{count3}</Text>
</View>




      {/* ✅ Checklists */}
      <View style={styles.imageRow}>
        <Image source={require("../../assets/images/siesta.jpg")} style={styles.image} />
        <Text style={styles.imageTitle}>se estaciono correctamente</Text>
        <View style={styles.checkContainer}>
          <CheckCircle label="Sí" selected={check1 === "Sí"} onPress={() => setCheck1("Sí")} />
          <CheckCircle label="No" selected={check1 === "No"} onPress={() => setCheck1("No")} />
        </View>
      </View>

      <View style={styles.imageRow}>
        <Image source={require("../../assets/images/malestacionado.jpg")} style={styles.image} />
        <Text style={styles.imageTitle}>solo se estaciono, mal.</Text>
        <View style={styles.checkContainer}>
          <CheckCircle label="Sí" selected={check2 === "Sí"} onPress={() => setCheck2("Sí")} />
          <CheckCircle label="No" selected={check2 === "No"} onPress={() => setCheck2("No")} />
        </View>
      </View>

  

      {/* ⭐ Ratings Robot y Driver */}
      <Text style={styles.sectionTitle}>Calificación Robot y Driver</Text>

      {/* Comentarios Robot */}
      <Text style={styles.ratingLabel}>Robot</Text>
      <StarRating rating={robotRating} setRating={setRobotRating} />
      <TextInput
        style={styles.commentBox2}
        placeholder="Escribe tus comentarios sobre el robot..."
        value={comment}
        onChangeText={setComment}
        multiline
      />

      {/* Comentarios Driver */}
      <Text style={styles.ratingLabel}>Driver</Text>
      <StarRating rating={driverRating} setRating={setDriverRating} />
      <TextInput
        style={styles.commentBox2}
        placeholder="Escribe tus comentarios sobre el driver..."
        value={comment}
        onChangeText={setComment}
        multiline
      />

      {/* ⭐ Rating General */}
      <Text style={styles.sectionTitle}>Calificación General</Text>
      <View style={styles.generalRating}>
        <StarRating rating={generalRating} setRating={setGeneralRating} />
      </View>

      {/* Comentarios Generales */}
      <Text style={styles.sectionTitle}>Comentarios Generales</Text>
      <TextInput
        style={styles.commentBox}
        placeholder="Escribe tus comentarios..."
        value={comment}
        onChangeText={setComment}
        multiline
      />

      {/* Botón Enviar */}
      <Pressable style={styles.button} onPress={() => alert("Datos enviados!")}>
        <Text style={styles.buttonText}>Enviar</Text>
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#c8b3a6",
    alignItems: "center",
    padding: 20,
  },
  header: {
    fontSize: 32,
    fontWeight: "bold",
    marginVertical: 20,
    color: "#5a3e36",
    textAlign: "center",
    alignSelf: "center",
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#5a3e36",
    marginVertical: 10,
    textAlign: "center",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 12,
    width: "90%",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 4,
  },
  icon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 42,
    fontSize: 16,
  },
  rowColumn: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "90%",
    marginBottom: 15,
  },
  inputBlock: {
    flex: 1,
    marginHorizontal: 5,
  },
  pickerContainer: {
    width: "90%",
    marginBottom: 20,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    color: "#5a3e36",
    fontWeight: "600",
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#5a3e36",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginTop: 5,
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  picker: {
    height: 50,
    width: "100%",
  },
  imageBlock: {
    width: "90%",
    alignItems: "center",
    marginBottom: 25,
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  imageRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    marginBottom: 20,
    gap: 20,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: 70,
    height: 70,
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
  },
  imageTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#5a3e36",
    width: 120,
    textAlign: "center",
  },
  counterText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#5a3e36",
    marginTop: 5,
  },
  checkContainer: {
    flexDirection: "row",
    gap: 12,
  },
  checkOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  circleSelected: {
    borderColor: "#8B5E3C",
  },
  circleUnselected: {
    borderColor: "#5a3e36",
  },
  innerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#8B5E3C",
  },
  checkLabel: {
    fontSize: 15,
    color: "#5a3e36",
    fontWeight: "500",
  },
  starsRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 5,
  },
  generalRating: {
    marginVertical: 20,
    alignItems: "center",
  },
  ratingLabel: {
    fontSize: 17,
    fontWeight: "600",
    color: "#5a3e36",
    textAlign: "center",
    marginBottom: 5,
  },
  commentBox: {
    width: "90%",
    height: 100,
    borderWidth: 1,
    borderColor: "#5a3e36",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    textAlignVertical: "top",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  commentBox2: {
    width: "90%",
    height: 70,
    borderWidth: 1,
    borderColor: "#5a3e36",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    textAlignVertical: "top",
    marginBottom: 20,
    marginTop: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  button: {
    backgroundColor: "#8B5E3C",
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 12,
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 30,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    
  },
  imageCounterRow: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  backgroundColor: "#fff",
  padding: 12,
  borderRadius: 12,
  width: "90%",
  marginBottom: 15,
  shadowColor: "#000",
  shadowOpacity: 0.05,
  shadowOffset: { width: 0, height: 2 },
  shadowRadius: 4,
  elevation: 2,
},
counterImage: {
  width: 60,
  height: 60,
  borderRadius: 10,
  backgroundColor: "#f5f5f5",
},
counterLabel: {
  fontSize: 16,
  fontWeight: "600",
  color: "#5a3e36",
  textAlign: "center",
  flex: 1,
},
counterNumber: {
  fontSize: 18,
  fontWeight: "bold",
  color: "#8B5E3C",
  width: 40,
  textAlign: "center",
},
});

export default App;