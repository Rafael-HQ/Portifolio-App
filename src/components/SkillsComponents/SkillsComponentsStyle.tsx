import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    borderRadius: 5,
    padding: 15,
    width: 300,
    height: 60,
    marginBottom: 10,
    backgroundColor: '#6d4a7c',
    flexDirection: 'column'
  },
  text: {
    fontWeight: 'bold'
  },
  icon:{
    alignSelf: 'flex-end'
  }
});