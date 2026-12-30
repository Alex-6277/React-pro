import ky from 'ky';

// export const api = ky.create({ prefix: getEnvVariable('VITE_API_URL') });
export const api = ky.create({
    prefix: 'https://api.v2.react-learning.ru',
});
