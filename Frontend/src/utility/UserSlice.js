import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
const getAllUsers = createAsyncThunk("getAllUsers", async ()=>{
    let data =await axios.get("", { withCredentials: true });
    console.log(data)

})
export const isCurrentUser = createAsyncThunk("isCurrentUser", async ()=>{
  try {
    console.log("ahdufgyu");
    let res = await axios.get(`${process.env.REACT_APP_API_URL}user/current`, {
      withCredentials: true,
    });
  } catch (error) {
    console.log(error);
    
  }
})
const userSlice = createSlice({
  name: "userSlice",
  initialState: {
    userList: [],
    user: "",
    isLoading: false,
    show: false,
  },
  reducers: {
    handleShow: (state, action) => {
      state.show = true;
    },
    handleClose: (state, action) => {
      state.show = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllUsers.pending, (state, action) => {
        state.isLoading = true;
        state.userList = [];
      })
      .addCase(getAllUsers.rejected, (state, action) => {
        state.isLoading = true;
        state.userList = [];
      })
      .addCase(getAllUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userList = action.payload;
      })
  },
});

export const {handleClose,handleShow} = userSlice.actions
export default userSlice.reducer