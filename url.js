const u = require('url');

const myUrl = 'https://facebook.com/dashboard.html?user=alex&role=admin';

const parseUrl = u.parse(myUrl,true);

console.log(parseUrl.host);
console.log(parseUrl.pathname);
console.log(parseUrl.query);
console.log(parseUrl.query.user);















