import {View, Text} from "react-native";
import {StyleSheet} from "react-native";


export default function HomeScreen() {
    return(
        <View style={styles.container}>
            <Text style= {styles.title}>SpendWise</Text>
            <Text style= {styles.subtitle}>Your Budgeting Companion!</Text>
        </View>
    )
}

const styles = StyleSheet.create({
container:{
flex:1,
backgroundColor:"#FFFFFF",
justifyContent:"center",
alignItems:"center",
},

title:{
    fontSize:28,
    fontWeight:"semibold",
    color: "black"
},

subtitle:{
    fontSize:16,
    color: "#94A3B8",
    alignItems:"center",
    marginTop:8
},
});