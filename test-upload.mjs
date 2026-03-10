import fs from 'fs';

const fileBuffer = fs.readFileSync('package.json');
const fileBlob = new Blob([fileBuffer], { type: 'application/json' });

const formData = new FormData();
formData.append('file', fileBlob, 'package.json');

fetch('http://localhost:3000/api/upload', {
    method: 'POST',
    body: formData
})
    .then(res => res.text().then(text => ({ status: res.status, text })))
    .then(console.log)
    .catch(console.error);
