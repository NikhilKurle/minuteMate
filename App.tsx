// App.tsx  (root of project — not inside src/)

import React from 'react';
import { Provider } from 'react-redux';                    
import { NavigationContainer } from '@react-navigation/native';
import { store } from './src/store/store';                 
import AppNavigator from './src/navigation/AppNavigator';


const App: React.FC = () => {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </Provider>
  );
};

export default App;