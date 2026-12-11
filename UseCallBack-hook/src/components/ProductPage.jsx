import React ,{useCallback} from 'react'
import ShippingForm from './ShippingForm'

const ProductPage = ({productId,reffer}) => {
    const handleSubmit = useCallback(
      (orderDetails) => {
        post(`/product/${productId}/buy`,{
            reffer,
            orderDetails
        })
      },
      [productId,reffer],
    )

  return (
    <div>
      <ShippingForm onSubmit={handleSubmit}/>
    </div>
  )
}

export default ProductPage
