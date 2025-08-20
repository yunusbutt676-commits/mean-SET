import axios from 'axios';

export const verifyRecaptcha = async (token) => {
  const url = `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`;
  const { data } = await axios.post(url);
  return data.success;
};
