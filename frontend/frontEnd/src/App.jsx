import React from 'react';

import { Outlet } from 'react-router';
import Footer from './childComponets/Footer';

const App = () => {
  return (
    <div className='w-full min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100'>
      <Outlet/>

      <Footer/>
      
    </div>
  );
}

export default App;
