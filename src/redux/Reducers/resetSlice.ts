import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ResetProps {
    email: string | undefined
}

interface ResetPropsArray {
    email: ResetProps | null
}

const emailState: ResetPropsArray = {
    email: null,
} 

export const email_Slice = createSlice({
    name: 'email',
    initialState: emailState,
    reducers: {
        setEmail: (state, action: PayloadAction<ResetProps>) => {
            state.email = action.payload
        }
    }
})

export const {setEmail} = email_Slice.actions;

export default email_Slice.reducer;