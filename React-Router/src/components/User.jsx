import React from 'react'
import { useParams } from 'react-router'

const User = () => {
    const params = useParams()
  return (
    <div>
      Hey This is a {params.userName}
    </div>
  )
}

export default User

