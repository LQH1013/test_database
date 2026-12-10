#!/bin/bash
cd /var/www/html
npm install 
pm2 start app.js || pm2 restart app.js
