import axios from "../customAxiosConfig/CustomAxiosConfig";

const UpdateOfferDataService = async (hobby) => {
  try {
    const adjustedHobby = hobby.price !== undefined ? { ...hobby, price: hobby.price / 100 } : hobby;
    return await axios.put(`/hobbies`, adjustedHobby);
  } catch (err) {
    let error = "";
    if (err.response) {
      error += err.response;
    }
    return error;
  }
};

export default UpdateOfferDataService;
