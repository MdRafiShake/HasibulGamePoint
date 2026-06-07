import React from 'react';
import Navbar from './Navbar';
import Profileinfo from './profileinfo';
import OrderRequest from './orderRequest';
import TransitionHistory from './transitionHistory';

const profile = () => {
  return (
    <div >
      <Navbar/>
      <Profileinfo/>
      <OrderRequest/>
      <TransitionHistory/>
    </div>
  );
}

export default profile;
