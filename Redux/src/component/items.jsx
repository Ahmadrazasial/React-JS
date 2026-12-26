import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, clearCart } from '../redux/ShoppingCart/Slicer/cartSlice';

const products = [
    { id: 1, name: "Mechanical Keyboard", price: 65 ,quantity:10},
    { id: 2, name: "Wireless Mouse", price: 30 ,quantity:10 },
    { id: 3, name: "USB-C Hub", price: 25 ,quantity:10 },
    { id: 4, name: "27-Inch Monitor", price: 220 ,quantity:10 },
    { id: 5, name: "Laptop Stand", price: 35 ,quantity:10 },
    { id: 6, name: "Noise-Canceling Headphones", price: 120 ,quantity:10 },
];



const Items = () => {
    const items = useSelector((state) => state.cart.items)
    const dispatch = useDispatch();
   
    return (
        <div className='container'>
            <div className="items">
                <h3>Products</h3>
                {
                    products.map(item => ( <div key={item.id}>
                            <div>{item.name} </div>
                            <div>Price : {item.price} </div>
                            <div>Stock : {item.quantity} </div>
                            <button onClick={() => dispatch(addItem(item))}>Add to cart</button>
                        </div>
                    ))}
            </div>
            <hr />
            <div className="cartItems">
                {items.length === 0  && <div>Cart is Empty</div>}{
                    items.map(item => (
                         <div key={item.id}>
                            <span>{item.name} (x{item.quantity})</span>
                            <button onClick={() => dispatch(removeItem(item.id))}>Remove</button>
                        </div>
                    ))}
            </div>
            <button onClick={()=>dispatch(clearCart())}>Empty Cart</button>
        </div>

    )
}

export default Items
