import { createSlice } from '@reduxjs/toolkit'

const dataSlice = createSlice({
  name: 'data',
  initialState: {
    data: [],
    loading : true,
    error: null,
    pagination :{
      next: null,
      previous: null
    }
  },
  reducers: {
    addData(state, action) {
      state.data = action.payload
    },
    setLoading(state, action) {
      state.loading = action.payload
    },
    setError(state, action) {
      state.error = action.payload
    },
    setPagination(state, action) {
      state.pagination = {...state.pagination, ...action.payload}
    }
  }
})

export const { addData,  setLoading, setError, setPagination } = dataSlice.actions
export default dataSlice.reducer