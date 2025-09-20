import React from 'react';
import { View, Text, Linking, Pressable } from 'react-native';
import { styles } from './SkillsComponentsStyle';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StackParamList } from '../../routes/types';
import {FontAwesome6, MaterialCommunityIcons} from '@expo/vector-icons'

export function SkillsComponents() {
  const navigation = useNavigation<NativeStackNavigationProp<StackParamList>>();
  return (
    <View>
      <Pressable style={styles.container} onPress={() => Linking.openURL('https://www.linkedin.com/in/qh-rafael/')}>
        <Text style={styles.text}>LinkedIn</Text>
        <FontAwesome6 name='linkedin' style={styles.icon} size={22}/>
      </Pressable>

      <Pressable style={styles.container} onPress={() => Linking.openURL('https://github.com/Rafael-HQ')}>
        <Text style={styles.text}>Git Hub</Text>
        <FontAwesome6 name='square-github' style={styles.icon} size={22}/>
      </Pressable>

      <Pressable style={styles.container} onPress={() => Linking.openURL('mailto:rh583100@gmail.com')}>
        <Text style={styles.text}>Email</Text>
        <MaterialCommunityIcons name='gmail' style={styles.icon} size={22}/>
      </Pressable>

      <Pressable style={styles.container} onPress={() => navigation.navigate('skills')}>
        <Text style={styles.text}>Skills</Text>
        <FontAwesome6 name='star-half-alt' style={styles.icon} size={22}/>
      </Pressable>
    </View>
  );
}
