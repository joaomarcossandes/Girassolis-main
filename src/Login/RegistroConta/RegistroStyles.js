import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },

  scroll: {
    alignItems: 'center',
    paddingBottom: 40,
  },

  logoContainer: {
    marginTop: 70,
    width: 240,
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  logoText: {
    width: 170,
    height: 60,
    zIndex: 2,
  },

  sunflower: {
    width: 52,
    height: 52,
    position: 'absolute',
    right: 18,
    top: 6,
    zIndex: 1,
  },

  title: {
    fontSize: 28,
    fontWeight: '600',
    color: '#333',
    marginTop: 25,
    marginBottom: 30,
  },

  form: {
    width: '82%',
  },

  label: {
    fontSize: 14,
    color: '#444',
    marginBottom: 7,
    marginTop: 14,
  },

  input: {
    width: '100%',
    height: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#000',
  },

  registerButton: {
    width: '100%',
    height: 48,
    backgroundColor: '#F5C400',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32,
  },

  registerButtonText: {
    color: '#444',
    fontSize: 15,
    fontWeight: '600',
  },

  loginButton: {
    width: '100%',
    height: 48,
    backgroundColor: '#8EC5FF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});