import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { store } from './src/store'; // You'll create this
import AppNavigator from './src/navigation/AppNavigator'; // You'll create this

const queryClient = new QueryClient();

function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <AppNavigator />
        </QueryClientProvider>
      </Provider>
    </SafeAreaProvider>
  );
}

export default App;