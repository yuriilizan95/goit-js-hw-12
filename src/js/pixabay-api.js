import axios from 'axios';

const API_KEY = '56849201-0cdd5977beeef4b4591a46b2e';

const BASE_URL = 'https://pixabay.com/api/';


export async function getImagesByQuery(query, page = 1) {
  const params = {
    key: API_KEY,
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: true,
    page,        
    per_page: 15,
  };

  const response = await axios.get(BASE_URL, { params });
  return response.data;
}