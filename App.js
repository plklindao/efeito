import { Text, View } from 'react-native';
import { useEffect, useState } from 'react';

export default function App() {
  const [mensagem, setMensagem] = useState ("Carregando mensagem motivacional")
  useEffect(()=>{
    setTimeout(()=>{setMensagem("A vida é um sopro, não deixe para amanhã o que vc pode fazer hoje!");
    },5000 );
  },[]);

  return (
    <View style={{marginTop:50, fontSize:24, alignItems: 'center',justifyContent: 'center', flex: 1, padding: 40}}>
      <Text> {mensagem} </Text>
    </View>
  );
}
