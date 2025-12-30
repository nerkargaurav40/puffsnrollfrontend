import axios from "axios";
import jwtDefaultConfig from "./jwtDefaultConfig";  
//axios.defaults.baseURL = "http://127.0.0.1:80001/";
//import dotenv from "dotenv";
//require("dotenv").config();
//dotenv.config();
axios.defaults.baseURL = import.meta.env.VITE_REACT_APP_BASEURL;
export default class JwtService {
  // ** jwtConfig <= Will be used by this service
  jwtConfig = { ...jwtDefaultConfig };
  // ** For Refreshing Token
  isAlreadyFetchingAccessToken = false;
  // ** For Refreshing Token
  subscribers = [];
  constructor(jwtOverrideConfig) {
    this.jwtConfig = { ...this.jwtConfig, ...jwtOverrideConfig };
    // ** Request Interceptor
    axios.interceptors.request.use(
      (config) => {
        // ** Get token from localStorage
        // const accessToken = this.getToken();
        const accessToken = this.getaccessToken();
        // ** If token is present add it to request's Authorization Header
        if (accessToken) {
          // ** eslint-disable-next-line no-param-reassign
          //config.headers.Authorization = `${this.jwtConfig.tokenType} ${accessToken}`;
          config.headers.Authorization = `${
            this.jwtConfig.tokenType
          } ${accessToken.slice(1, -1)}`;
          /* config.headers.ContentType = `application/json`; */
        }
        return config;
      },
      (error) => Promise.reject(error)
    );
    // ** Add request/response interceptor
    axios.interceptors.response.use(
      (response) => response,
      (error) => {
        // ** const { config, response: { status } } = error
        const { config, response } = error;
        const originalRequest = config;
        // ** if (status === 401) {
        if (response && response.status === 401) {
          if (!this.isAlreadyFetchingAccessToken) {
            this.isAlreadyFetchingAccessToken = true;
            this.refreshToken().then((r) => {
              this.isAlreadyFetchingAccessToken = false;
              // ** Update accessToken in localStorage
              this.setToken(r.data.accessToken);
              this.setRefreshToken(r.data.refreshToken);
              this.onAccessTokenFetched(r.data.accessToken);
            });
          }
          const retryOriginalRequest = new Promise((resolve) => {
            this.addSubscriber((accessToken) => {
              // ** Make sure to assign accessToken according to your response.
              // ** Check: https://pixinvent.ticksy.com/ticket/2413870
              // ** Change Authorization header
              originalRequest.headers.Authorization = `${this.jwtConfig.tokenType} ${accessToken}`;
              resolve(this.axios(originalRequest));
            });
          });
          return retryOriginalRequest;
        }
        return Promise.reject(error);
      }
    );
  }
  onAccessTokenFetched(accessToken) {
    this.subscribers = this.subscribers.filter((callback) =>
      callback(accessToken)
    );
  }
  addSubscriber(callback) {
    this.subscribers.push(callback);
  }
  getToken() {
    return localStorage.getItem(this.jwtConfig.storageTokenKeyName);
  }
  getRefreshToken() {
    return localStorage.getItem(this.jwtConfig.storageRefreshTokenKeyName);
  }
  setToken(value) {
    localStorage.setItem(this.jwtConfig.storageTokenKeyName, value);
  }
  setRefreshToken(value) {
    localStorage.setItem(this.jwtConfig.storageRefreshTokenKeyName, value);
  }
  getaccessToken() {
    return localStorage.getItem(this.jwtConfig.accessToken);
  }
  login(...args) {
    return axios.post(this.jwtConfig.loginEndpoint, ...args);
  }
  checkOTP(...args) {
    return axios.post(this.jwtConfig.checkOTP, ...args);
  }
  refreshtoken(...args) {
    return axios.post(this.jwtConfig.refreshToken, ...args);
  }
  updateVendor(uid, ...args) {
    //return axios.put(this.jwtConfig.getAllVendor, ...args);
    return axios.put(`${this.jwtConfig.getAllVendor}${uid}/`, ...args);
  }
  getVendor() {
    return axios.get(this.jwtConfig.getAllVendor);
  }
  addVendor(...args) {
    return axios.post(this.jwtConfig.getAllVendor, ...args);
  }
  deleteVendor(uid = "") {
    return axios.delete(`${this.jwtConfig.addVendor}${uid}/`);
  }
  getSupplyType(id = "") {
    return axios.get(this.jwtConfig.getSupplyType + id);
  }
  getAccountType() {
    return axios.get(this.jwtConfig.getAccountType);
  }
  register(...args) {
    return axios.post(this.jwtConfig.registerEndpoint, ...args);
  }
  refreshToken() {
    return axios.post(this.jwtConfig.refreshEndpoint, {
      refreshToken: this.getRefreshToken(),
    });
  }

  addTax(...args) {
    return axios.post(this.jwtConfig.addTax, ...args);
  }
  getTax() {
    return axios.get(this.jwtConfig.getTax);
  }
  updateTax(uid, ...args) {
    return axios.put(`${this.jwtConfig.updateTax}${uid}/`, ...args);
  }

  deleteTax(uid = "") {
    return axios.delete(`${this.jwtConfig.addTax}${uid}/`);
  }

  getMeasurement() {
    return axios.get(this.jwtConfig.getMeasurement);
  }
  addMeasurement(...args) {
    return axios.post(this.jwtConfig.addMeasurement, ...args);
  }
  updateMeasurement(uid, ...args) {
    return axios.put(`${this.jwtConfig.addMeasurement}${uid}/`, ...args);
  }
  deleteMeasurement(uid = "") {
    return axios.delete(`${this.jwtConfig.addMeasurement}${uid}/`);
  }
  getPackage() {
    return axios.get(this.jwtConfig.getPackage);
  }

  addPackage(...args) {
    return axios.post(this.jwtConfig.addPackage, ...args);
  }
  updatePackage(uid, ...args) {
    return axios.put(`${this.jwtConfig.addPackage}${uid}/`, ...args);
  }
  deletePackage(uid = "") {
    return axios.delete(`${this.jwtConfig.addPackage}${uid}/`);
  }

  /* getSupplyType(id = "") {
    return axios.get(this.jwtConfig.getSupplyType + id);
  } */
  /* getAccountType() {
    return axios.get(this.jwtConfig.getAccountType);
  } */
  getCategory() {
    return axios.get(this.jwtConfig.getCategory);
  }
  addCategory(...args) {
    return axios.post(this.jwtConfig.getCategory, ...args);
  }
  updateCategory(uid, ...args) {
    return axios.put(`${this.jwtConfig.getCategory}${uid}/`, ...args);
  }
  deleteCategory(uid = "") {
    return axios.delete(`${this.jwtConfig.getCategory}${uid}/`);
  }
  addProduct(...args) {
    return axios.post(this.jwtConfig.product, ...args);
  }
  updateProduct(uid, ...args) {
    return axios.put(`${this.jwtConfig.product}${uid}/`, ...args);
  }
  getProduct(id = "") {
    return axios.get(this.jwtConfig.product + id);
  }
  deleteProduct() {
    return axios.delete(this.jwtConfig.product);
  }
  getPackaging() {
    return axios.get(this.jwtConfig.packaging);
  }
  getMeasurementUnit() {
    return axios.get(this.jwtConfig.measurementUnit);
  }
  getTaxList() {
    return axios.get(this.jwtConfig.tax);
  }
  vendorProduct(...args) {
    return axios.post(this.jwtConfig.vendorProduct, ...args);
  }
  addUser(...args) {
    return axios.post(this.jwtConfig.addUser, ...args);
  }

  updateUser(uid, ...args) {
    return axios.post(`${this.jwtConfig.addUser}${uid}/`, ...args);
  }

  getAllUser() {
    return axios.get(this.jwtConfig.addUser);
  }

  getWalkinUser(type) {
    return axios.get(`${this.jwtConfig.addUser}${type}`);
  }

  createOrder(...args) {
    return axios.post(this.jwtConfig.manageorder, ...args);
  }
  modifyOrder(uid, ...args) {
    return axios.put(`${this.jwtConfig.manageorder}${uid}/`, ...args);
  }
  getOrder(uid = "") {
    return axios.get(this.jwtConfig.manageorder + uid);
  }
  updateUser(uid, ...args) {
    return axios.put(`${this.jwtConfig.addUser}${uid}/`, ...args);
  }
  deleteUser(uid = "") {
    return axios.delete(`${this.jwtConfig.addUser}${uid}/`);
  }
  /* addStock(...args) {
    return axios.post(this.jwtConfig.addStock, ...args);
  }
  getAllStock(uid = "") {
    return axios.get(this.jwtConfig.addStock + uid);
  }
  updateStock(uid, ...args) {
     return axios.put(`${this.jwtConfig.addStock}${uid}/`, ...args);
  }
  deleteStock(uid = "") {
    return axios.delete(`${this.jwtConfig.addStock}${uid}/`);
  } */
  getGenratedOrderList(uid = "") {
    return axios.get(this.jwtConfig.genratedOrderList + uid);
  }

  getAttendance() {
    return axios.get(this.jwtConfig.attendance);
  }
  addAttendance(...args) {
    return axios.post(this.jwtConfig.attendance, ...args);
  }
  searchAttendanceReport(data) {
    return axios.get(`${this.jwtConfig.attendanceReport}${data}`);
  }

  getSubCategory() {
    return axios.get(this.jwtConfig.subCategory);
  }

  addSubCategory(...args) {
    return axios.post(this.jwtConfig.subCategory, ...args);
  }
  updateSubCategory(uid, ...args) {
    return axios.put(`${this.jwtConfig.subCategory}${uid}/`, ...args);
  }

  deleteSubCategory(uid = "") {
    return axios.delete(`${this.jwtConfig.subCategory}${uid}/`);
  }
  getProdcutVarients(uid = "") {
    return axios.get(this.jwtConfig.productVariants + uid);
  }

  getOutletVarients(id = ""){
    return axios.get(this.jwtConfig.outletVariantStock + id);
  }



  addProductVariants(...args) {

    return axios.post(this.jwtConfig.productVariants, ...args);
  }

  updateProductVariants(uid, ...args) {
    return axios.put(`${this.jwtConfig.productVariants}${uid}/`, ...args);
  }

  deleteProductVariants(uid = "") {
    return axios.delete(`${this.jwtConfig.productVariants}${uid}/`);
  }

  getCustOrder() {
    return axios.get(this.jwtConfig.outletOrder);
  }

  updateOrderStatus(id, ...args) {
    return axios.put(`${this.jwtConfig.outletOrder}${id}/`, ...args);
  }

  addCustomerItem(...args) {
    return axios.post(this.jwtConfig.cartItemOutlet, ...args);
  }

  getCustomerItem(id) {
    return axios.get(`${this.jwtConfig.cartItemOutlet}?cart_id=${id}`);
  }

  addoutletCustomerPayment(...args) {
    return axios.post(this.jwtConfig.outletCustomerPayment, ...args);
  }

  getOrderByID(id) {
    return axios.get(`${this.jwtConfig.outletOrder}${id}/`);
  }

  getPnrProducts() {
    return axios.get(this.jwtConfig.getPnrProduct);
  }
  deleteOutletOrder(id = "") {
    return axios.delete(`${this.jwtConfig.outltOrder}${id}/`);
  }

  getCustomerOrder(...args) {
    return axios.post(this.jwtConfig.customerOrder, ...args);
  }

  getAllStock() {
    return axios.get(this.jwtConfig.stock);
  }

  addStock(...args) {
    return axios.post(this.jwtConfig.stock, ...args);
  }

  updatestock(id, ...args) {
    return axios.put(`${this.jwtConfig.stock}${id}/`, ...args);
  }

  deleteStock(uid = "") {
    return axios.delete(`${this.jwtConfig.stock}${uid}/`);
  }

  addProductBatch(...args) {
    return axios.post(this.jwtConfig.productBatch, ...args);
  }

  getOutletOrder() {
    return axios.get(this.jwtConfig.getOutletOrder);
  }

  updateOutletOrder(...args) {
    return axios.post(this.jwtConfig.updateOutletOrder, ...args);
  }

  updateCartItems(id, ...args) {
    //updateCartItems

    return axios.put(`${this.jwtConfig.updateCartItems}?id=${id}`, ...args);
  }

  getCartItems() {
    return axios.get(this.jwtConfig.updateCartItems);
  }

  getInvoiceNumber() {
    return axios.get(this.jwtConfig.invoiceNumber);
  }

  getUserDetails(id) {
    return axios.get(`${this.jwtConfig.getUserDetails}${id}/`);
  }

  createInvoice(...args) {
    return axios.post(this.jwtConfig.createInvoice, ...args);
  }

  getOutletInvoice() {
    return axios.get(this.jwtConfig.outletInvoice);
  }
  getOutletOrderData(id) {
    return axios.get(`${this.jwtConfig.getOutletOrder}${id}/`);
  }

  update_Stock(...args) {
    return axios.post(this.jwtConfig.updateStock, ...args);
  }

  getOrderSummary(data){
   
    return axios.get(`${this.jwtConfig.orderSummary}${data}`);
  }

  getExpriyStockSummary(data){
    return axios.get(`${this.jwtConfig.expiryStockSummary}${data}`);
  }

  createCustomOrder(...args){
    return axios.post(this.jwtConfig.customOrders, ...args);
  }

  uploadImageCustomOrder(id, ...args){
    return axios.post(`${this.jwtConfig.customOrders}${id}/upload-images/`, ...args);
  }

  getCustomOrder(){
    return axios.get(`${this.jwtConfig.customOrders}list/`);
  }

  customOrderPayment(id){
    return axios.post(`${this.jwtConfig.customOrders}${id}/pay/`);
  }

  updateCustomOrderPayment(id, ...args){
    return axios.put(`${this.jwtConfig.customOrders}${id}/update/`, ...args);

  }

  updateCart(...args)
  {
    
    return axios.post(this.jwtConfig.updateCart, ...args);

  }

  getSchemes()
  {
    return axios.get(this.jwtConfig.schemes);
  }

  getCombos()
  {
    return axios.get(this.jwtConfig.combos);
  }

}


/*
  const fileList = orderData.productImage.map((file) => {
          const formData = new FormData();
          formData.append("images", file);
        //   formData.append("order", data.order_id);
          return formData;
        });

*/