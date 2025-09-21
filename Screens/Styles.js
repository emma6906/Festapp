import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { 
    padding: 16,
    backgroundColor: '#FFF8F0', 
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#FFA500', 
    shadowColor: '#FFA500',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  title: { 
    fontSize: 20, 
    fontWeight: '700', 
    marginBottom: 8,
    color: '#FF7A00', 
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#FFA500',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    backgroundColor: '#FFF4E5', 
  },
  row: { 
    paddingVertical: 8,
    fontSize: 16,
  },
  buttonPrimary: {
    backgroundColor: '#FFA500',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
