const http = require('http');

const options = {
  hostname: 'localhost',
  port: 3333,
  path: '/api/uploads/avatars/e212b882bc08566ef2e34cb515fed11e.jpeg',
  method: 'GET'
};

const req = http.request(options, (res) => {
  console.log(`STATUS (global prefix): ${res.statusCode}`);
});
req.end();

const options2 = {
  hostname: 'localhost',
  port: 3333,
  path: '/uploads/avatars/e212b882bc08566ef2e34cb515fed11e.jpeg',
  method: 'GET'
};

const req2 = http.request(options2, (res) => {
  console.log(`STATUS (no prefix): ${res.statusCode}`);
});
req2.end();
