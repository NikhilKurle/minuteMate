// App.tsx  (root of project — not inside src/)

import React from 'react';
import { Provider } from 'react-redux';                    
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store } from './src/store/store';                 
import AppNavigator from './src/navigation/AppNavigator';


const App: React.FC = () => {
  return (
    <Provider store={store}>
      <SafeAreaProvider> 
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
       </SafeAreaProvider>
    </Provider>
  );
};

export default App;