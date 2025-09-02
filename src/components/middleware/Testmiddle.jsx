import React from 'react'

function Testmiddle(store) {
    return (next) => {
        return (action) => {
          console.log('hello',action)
        }
    }
}

export default Testmiddle