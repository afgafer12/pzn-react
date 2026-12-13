import axios from "../axios";
const pathRsc = '/bayar';

export const bayarDetil = async (id) => {
  return await axios.get(pathRsc+`/${id}`);
}
