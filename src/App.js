import logo from './logo.svg';
import './App.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Routes } from 'react-router-dom';
import UsersPage from './feature/users/UsersPage';

function App() {

  const queryClient = new QueryClient();

  return (
  <QueryClientProvider client={queryClient}>
   <Routes>
    <Route path='/' element={<UsersPage/>}/>
   </Routes> 
  </QueryClientProvider>
  );
}

export default App;
