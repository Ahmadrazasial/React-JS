import React, {memo,useState} from 'react'

const ShippingForm = ({onSubmit}) => {
    const [count, setCount] = useState(1)
    const handleSubmit = (e) => {
        e.preventDefault()
        const formData = new FormData(e.target)
        const orderDetails = {
            ...Object.fromEntries(formData),
        }
        onSubmit(orderDetails)
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <label>
                <button type="button" onClick={()=>setCount(count+1)}>+</button>
                {count}
                <button type="button" onClick={()=>setCount(count-1)}>-</button>
            </label>
            <label> Street:<input type="text" name="street" /></label>
            <label> City:<input type="text" name="city" /></label>
            <label> Postal Code:<input type="text" name="postalCode" /></label>
            <button type="submit">Submit</button>
        </form>
      
    </div>
  )
}

export default memo(ShippingForm)
