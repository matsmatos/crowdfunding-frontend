const fs = require('fs');
const path = require('path');

const apiUrl = process.env.API_URL || 'https://crowdfunding-backend-2yf0.onrender.com/api';

const envContent = `export const environment = {
  production: true,
  apiUrl: '${apiUrl}'
};
`;

const envPath = path.join(__dirname, 'src', 'environments', 'environment.prod.ts');
fs.writeFileSync(envPath, envContent);

console.log(`✅ Environment configured with API URL: ${apiUrl}`);
