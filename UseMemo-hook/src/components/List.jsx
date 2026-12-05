import React, { memo } from 'react'

const List =memo(function List({magicalNumbers})  {
  return (
    <div>
      <ul>
              {magicalNumbers && magicalNumbers.map((num) => {
                return <li key={num.index}>{num.index}</li>
              })}
            </ul>
    </div>
  )
})

export default List
