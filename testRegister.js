const axios = require('axios');
(async ()=>{
    try {
        const res = await axios.post('http://localhost:5000/api/auth/register', {name:'ScriptUser', email:'script@example.com', password:'password123'});
        console.log('status', res.status, 'data', res.data);
    } catch(err) {
        console.error('error', err.response?.status, err.response?.data, err.message);
    }
})();