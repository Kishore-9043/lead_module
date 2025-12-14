export const contractEsignCreateAPI = {
  method: "POST",
  url: process.env.BACKEND_AI + "/duplicates",
  // headers: {
  //   apikey: process.env.E_SIGN_API_KEY,
  //   // contentType: 'application/json',
  //   //authorization: ' Bearer token'
  // },
  data: {},
};

export const PANFetchAPI = {
  method: "POST",
  url: process.env.E_SIGN_BASE_URL + "/v4/pan_fetch_advance",
  headers: {
    apikey: process.env.E_SIGN_API_KEY,
    contentType: "application/json",
    //authorization: ' Bearer token'
  },
  data: {},
};

export const SAP_POST_VENDOR = {
  method: "POST",
  url: process.env.SAP_URL,
  headers: {
    contentType: "application/json",
  },
  data: {},
};

export const SAP_POST_AR_DOWN_PAYMENTS = {
  method: "POST",
  url: process.env.SAP_URL,
  headers: {
    contentType: "application/json",
  },
  data: {},
};

export const SAP_VENDOR_LIST = {
  method: "POST",
  url: process.env.SAP_URL,
  headers: {
    contentType: "application/json",
  },
  data: {},
};

export const SAP_COMMODITY_DEPOSITE_API = {
  method: "POST",
  url: process.env.SAP_URL,
  headers: {
    contentType: "application/json",
  },
  data: {},
};

export const PANAdvanceFetchAPI = {
  method: "POST",
  url: process.env.E_SIGN_BASE_URL + "/v1/pan_advance_plus",
  headers: {
    apikey: process.env.E_SIGN_API_KEY,
    contentType: "application/json",
    //authorization: ' Bearer token'
  },
  data: {},
};

export const GSTDetailsFromPANAPI = {
  method: "POST",
  url: process.env.E_SIGN_BASE_URL + "/v1/get-gstin-from-PAN",
  headers: {
    apikey: process.env.E_SIGN_API_KEY,
    contentType: "application/json",
    //authorization: ' Bearer token'
  },
  data: {},
};

export const CheckLeadDuplicatesAI = {
  method: "POST",
  url: process.env.BACKEND_AI + "/duplicates",
  headers: {
   // apikey: process.env.E_SIGN_API_KEY,
    contentType: "application/json",
    //authorization: ' Bearer token'
  },
  data: {},
};

export const CreateLeadAI = {
  method: "POST",
  url: process.env.E_SIGN_BASE_URL + "/v3/document_verification",
  headers: {
    apikey: process.env.E_SIGN_API_KEY,
    contentType: "application/json",
    //authorization: ' Bearer token'
  },
  data: {},
};

export const UpdateLeadAI = {
  method: "POST",
  url: process.env.E_SIGN_BASE_URL + "/v3/document_verification",
  headers: {
    apikey: process.env.E_SIGN_API_KEY,
    contentType: "application/json",
    //authorization: ' Bearer token'
  },
  data: {},
};

export const DeleteLeadAI = {
  method: "POST",
  url: process.env.E_SIGN_BASE_URL + "/v3/document_verification",
  headers: {
    apikey: process.env.E_SIGN_API_KEY,
    contentType: "application/json",
    //authorization: ' Bearer token'
  },
  data: {},
};

