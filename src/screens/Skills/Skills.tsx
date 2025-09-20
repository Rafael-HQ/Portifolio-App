import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { StackParamList } from '../../routes/types';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {FontAwesome, MaterialCommunityIcons, FontAwesome6} from '@expo/vector-icons'

import { styles } from './SkillsStyle';

export function Skills() {
  const navigation = useNavigation<NativeStackNavigationProp<StackParamList>>();
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.text}>C# | .Net Core</Text>
        <View style={{flexDirection: 'row', alignSelf: 'flex-end',}}>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star-o' size={20}/>
        <FontAwesome name='star-o' size={20}/>
        <MaterialCommunityIcons name='language-csharp' size={25}/>
        </View>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.text}>JavaScript</Text>
        <View style={{flexDirection: 'row', alignSelf: 'flex-end',}}>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star-o' size={20}/>
        <MaterialCommunityIcons name='language-javascript' size={25}/>
        </View>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.text}>React</Text>
        <View style={{flexDirection: 'row', alignSelf: 'flex-end',}}>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star-o' size={20}/>
        <FontAwesome name='star-o' size={20}/>
        <MaterialCommunityIcons name='react' size={25}/>
        </View>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.text}>HTML | CSS</Text>
        <View style={{flexDirection: 'row', alignSelf: 'flex-end',}}>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star' size={20}/>
        <MaterialCommunityIcons name='language-html5' size={25}/>
        </View>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.text}>SQL</Text>
        <View style={{flexDirection: 'row', alignSelf: 'flex-end',}}>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star-o' size={20}/>
        <FontAwesome name='star-o' size={20}/>
        <FontAwesome name='star-o' size={20}/>
        <MaterialCommunityIcons name='database' size={25}/>
        </View>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.text}>Git | GitHub</Text>
        <View style={{flexDirection: 'row', alignSelf: 'flex-end',}}>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star' size={20}/>
        <FontAwesome name='star-o' size={20}/>
        <FontAwesome6 name='git-alt' size={25}/>
        </View>
      </View>
      <Pressable style={{borderWidth:1, backgroundColor: '#6d4a7c', padding: 20, borderRadius: 20}}
      onPress={() => navigation.popTo('home') }
      >
        <Text style={{fontWeight: 'bold'}}>Voltar</Text>
      </Pressable>
        <StatusBar style="light" />
    </View>
  );
}