import React from 'react';
import { Image, ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Video, ResizeMode } from 'expo-av'; // Importe o ResizeMode
import logo from '../../../assets/images/perfil.jpg';
import { SkillsComponents } from '../../components/SkillsComponents/SkillsComponents';
import { AboutMe } from '../../components/AboutMe/AboutMe';
import BackVideo from '../../../assets/images/BlackRole.mp4';

export function Home() {
  return (
    <>
      <Video
        source={BackVideo}
        style={StyleSheet.absoluteFill}
        resizeMode={ResizeMode.COVER} 
        shouldPlay
        isLooping
        isMuted
      />
      <ScrollView
        contentContainerStyle={{
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: 290,
        }}
      >
        <Image source={logo} style={styles.logo} />
        <SkillsComponents />
        <AboutMe />
        <StatusBar style="light" />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  logo: {
    height: 130,
    width: 130,
    borderRadius: 50,
    position: 'absolute',
    top: 100,
  },
});