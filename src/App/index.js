
import './App.css';
import WelcomeMessage from './WelcomeMessage';
import styled from 'styled-components';
import AppLayout from './AppLayout';
import AppBar from './AppBar';
import { Provider } from 'react-redux';
import Store from './Store';
function App() {
  return (
    <AppLayout>
    <Provider store={Store}>
       <AppBar/>
      <WelcomeMessage/>
       </Provider>
    </AppLayout>

  );
}

export default App;
