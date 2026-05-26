import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },

  scrollContainer: {
    flexGrow: 1,
    alignItems: 'center',
    paddingBottom: 40,
  },

  logoContainer: {
    marginTop: 120,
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

  form: {
    width: '82%',
    marginTop: 70,
  },

  label: {
    fontSize: 14,
    color: '#444',
    marginBottom: 6,
  },

  input: {
    width: '100%',
    height: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#000',
  },

  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 14,
  },

  checkbox: {
    width: 16,
    height: 16,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#999',
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
    backgroundColor: '#FFF',
  },

  checkboxActive: {
    backgroundColor: '#000',
    borderColor: '#000',
  },

  check: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },

  rememberTitle: {
    fontSize: 12,
    color: '#444',
  },

  rememberSubtitle: {
    fontSize: 11,
    color: '#A0A0A0',
    marginTop: 2,
  },

  loginButton: {
    width: '100%',
    height: 48,
    backgroundColor: '#F5C400',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },

  loginButtonText: {
    color: '#444',
    fontSize: 15,
    fontWeight: '600',
  },

  registerButton: {
    width: '100%',
    height: 48,
    backgroundColor: '#8EC5FF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },

  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});