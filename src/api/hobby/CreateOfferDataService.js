import axios from "../customAxiosConfig/CustomAxiosConfig";

const CreateOfferDataService = (info) => {
  try {
    const adjustedInfo = info && info.price !== undefined
      ? { ...info, price: info.price / 100 }
      : info;
    return axios.post(`/hobbies`, adjustedInfo);
  } catch (err) {
    let error = "";
    if (err.response) {
      error += err.response;
    }
    return error;
  }
};

export default CreateOfferDataService;
