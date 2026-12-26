import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../counter/counter'
import cartReducer from "../ShoppingCart/Slicer/cartSlice"

const localCardItems = ()=>{
  try {
    const saved = localStorage.getItem("cartItems");
   return saved ? JSON.parse(saved) : [];
   
  } catch {
    return []
  }
}

export const store = configureStore({
  reducer: {
    counter:counterReducer,
     cart:cartReducer
  }
  ,preloadedState:{
    cart:{items:localCardItems()}
  }
})

store.subscribe(()=>{
  const items = store.getState().cart.items;
  localStorage.setItem("cartItems",JSON.stringify(items));
})
