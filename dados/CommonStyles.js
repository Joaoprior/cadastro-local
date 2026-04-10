import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eee',
    padding: 20,
  },

  inputContainer: {
    marginTop: 40,
  },

  input: {
    marginTop: 10,
    height: 60,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    paddingHorizontal: 20,
    fontSize: 16,
  },

  button: {
    marginTop: 20,
    height: 60,
    backgroundColor: '#1E3AFF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonTextBig: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  textItem: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  deleteButton: {
    backgroundColor: 'red',
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
  }
});