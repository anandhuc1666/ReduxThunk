// import { configureStore } from "@reduxjs/toolkit";
// import todoslicereducer from './Todoslice'

// const store = configureStore({
//     reducer:{
//         todo:todoslicereducer
//     }
// })

// export default store

import { configureStore } from "@reduxjs/toolkit";
import countSlicereducer from './Todoslice'

const store = configureStore({
    reducer:{
        counter:countSlicereducer
    }
})
export default store