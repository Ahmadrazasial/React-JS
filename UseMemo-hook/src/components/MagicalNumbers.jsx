import React from 'react'
import {  useMemo  } from 'react'

import List from './List.jsx'
import { countContext } from '../App.jsx'

const MagicalNumbers = () => {
    const numbers = React.useContext(countContext);

    const magicalNumbers = useMemo(() =>
        numbers.filter(num => num.isMagical === true)
        , [numbers])

 
    
    return (
        <div>
            <List magicalNumbers={magicalNumbers} />
        </div>
    )
}

export default MagicalNumbers
