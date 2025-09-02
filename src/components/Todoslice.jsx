import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";

// const todoslice = createSlice({
//     name:"todo",
//     initialState:[],
//     reducers:{
//         addTodo:(state,action)=>{
//             state.push({text:action.payload})
//         },
//         removeTodo:(state,action)=>{
//             state.splice(action.payload,1)
//         }
//     }
// })
// export const {addTodo,removeTodo} = todoslice.actions;
// export default todoslice.reducer;
export const incrementAsync = createAsyncThunk(
    "countincrementAsync",
    async (amount, thunkAPI)=>{
        await new Promise((resolve)=>setTimeout(resolve,1000))
        return amount;
    }
)
const countSlice = createSlice({
    name:"count",
    initialState:{value:0},
    reducers:{
        increment:((state)=>{state.value +=1}),
        decrement:((state)=>{state.value -=1})
    },
    extraReducers: (builder) =>{
        builder
      .addCase(incrementAsync.pending,(state)=>{
        state.status = "loading";
      })
      .addCase(incrementAsync.fulfilled, (state, action)=>{
        state.status= "succeeded";
        state.value +=action.payload;
      })
      .addCase(incrementAsync.rejected, ((state)=>{
        state.status = "failed"
      }))
    }
})

export const{increment,decrement} = countSlice.actions;
export default countSlice.reducer