import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';
export const pasteSlice = createSlice({
  name: 'paste',
  initialState: {
  pastes:localStorage.getItem("pastes")
  ?JSON.parse(localStorage.getItem("pastes"))
  :[]
},
  reducers: {
    addToPastes: (state, action) => {
  const newPaste = action.payload;

  // 🔍 check duplicate (by title OR content)
  const exists = state.pastes.find(
    (p) =>
      p.title === newPaste.title ||
      p.content === newPaste.content
  );

  if (exists) {
    toast.error("Paste already exists!");
    return;
  }

  // ✅ add if not duplicate
  state.pastes.push(newPaste);
  localStorage.setItem("pastes", JSON.stringify(state.pastes));
  toast.success("Paste Created Successfully");
},
     updateToPastes: (state, action) => {
  const paste = action.payload;

  const index = state.pastes.findIndex((item) => item._id === paste._id);

  if (index >= 0) {
    state.pastes[index] = paste;
    localStorage.setItem("pastes", JSON.stringify(state.pastes));
    toast("Paste Updated Successfully");
  }
},
    resetallPastes: (state,action)  => {
      state.pastes = [];
      localStorage.removeItem("pastes");
    },
   removeFrompastes: (state, action) => {
  const id = action.payload;

  // filter out the paste to delete
  state.pastes = state.pastes.filter((p) => p._id !== id);

  // update localStorage
  localStorage.setItem("pastes", JSON.stringify(state.pastes));

  // optional toast
  toast.success("Paste Deleted Successfully");
},},
})

// Action creators are generated for each case reducer function
export const { addToPastes,updateToPastes,resetallPastes,removeFrompastes } = pasteSlice.actions

export default pasteSlice.reducer