import PocketBase from 'pocketbase';

export const pb = new PocketBase('https://pb.devpgs.app/_');

export const getAuthState = () => {
  const authData = localStorage.getItem('pocketbase_auth');
  if (authData) {
    try {
      return JSON.parse(authData);
    } catch (e) {
      localStorage.removeItem('pocketbase_auth');
      return null;
    }
  }
  return null;
};


export const saveAuthState = (authData) => {
  if (authData) {
    localStorage.setItem('pocketbase_auth', JSON.stringify(authData));
  } else {
    localStorage.removeItem('pocketbase_auth');
  }
}; 