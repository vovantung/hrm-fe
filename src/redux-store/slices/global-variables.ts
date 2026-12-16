import { createSlice } from '@reduxjs/toolkit'

export const globalVariablesSlice = createSlice({
  name: 'custom_url',
  initialState: {
    url: 'https://backend.txuyen.com',
    url_auth: 'https://backend.txuyen.com/auth',

    url_report: 'https://backend.txuyen.com/report',
    url_saga: 'https://backend.txuyen.com/saga',

    // ERP Java (Spring Boot, E:\Data\Project\erp): các endpoint gốc /acc, /api, /hrm — KHÔNG có prefix /saga.
    // Dev local: ERP chạy cổng 8080 mặc định. Khi deploy qua gateway thì đổi sang VD 'https://backend.txuyen.com/erp'
    url_erp: 'http://localhost:8080'

    // url_saga: 'http://localhost:8080/saga',
    // url_report: 'http://localhost:8080/report'

    // url_auth: 'http://localhost:8081',
  },
  reducers: {}
})

export default globalVariablesSlice.reducer
