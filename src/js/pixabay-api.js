import axios from 'axios';

const API_KEY = '56849201-0cdd5977beeef4b4591a46b2e';

const BASE_URL = 'https://pixabay.com/api/';

export function getImagesByQuery(query) {
    const params = {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
    };

    return axios.get(BASE_URL, { params }).then(response => response.data);

}
