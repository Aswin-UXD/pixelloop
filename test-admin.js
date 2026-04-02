const http = require('http');

// Test admin authentication
async function testAdminAuth() {
  console.log('🔐 Testing Admin Authentication with 2FA...\n');

  // Test login
  const loginData = JSON.stringify({ password: 'admin123' });

  const loginOptions = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/admin/auth',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': loginData.length
    }
  };

  return new Promise((resolve, reject) => {
    const req = http.request(loginOptions, (res) => {
      console.log(`✅ Password authentication response: ${res.statusCode}`);

      let data = '';
      res.on('data', (chunk) => data += chunk);

      res.on('end', () => {
        try {
          const loginResponse = JSON.parse(data);

          if (res.statusCode === 200 && loginResponse.requiresTwoFactor) {
            console.log('✅ Password accepted, 2FA required');

            // For testing, use a known 2FA code (in production this would come from email/SMS)
            const twoFactorCode = '123456';

            // Test 2FA verification
            const twoFactorData = JSON.stringify({
              twoFactorCode,
              sessionId: loginResponse.sessionId
            });

            const twoFactorOptions = {
              hostname: 'localhost',
              port: 3000,
              path: '/api/admin/auth',
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Content-Length': twoFactorData.length,
                'Cookie': res.headers['set-cookie'] ? res.headers['set-cookie'].join('; ') : ''
              }
            };

            const twoFactorReq = http.request(twoFactorOptions, (twoFactorRes) => {
              console.log(`✅ 2FA verification response: ${twoFactorRes.statusCode}`);

              let twoFactorData = '';
              twoFactorRes.on('data', (chunk) => twoFactorData += chunk);

              twoFactorRes.on('end', () => {
                try {
                  const twoFactorResponse = JSON.parse(twoFactorData);

                  if (twoFactorRes.statusCode === 200 && twoFactorResponse.twoFactorVerified) {
                    console.log('✅ 2FA verification successful');

                    // Test final authentication check
                    const checkOptions = {
                      hostname: 'localhost',
                      port: 3000,
                      path: '/api/admin/auth',
                      method: 'GET',
                      headers: {
                        'Cookie': twoFactorRes.headers['set-cookie'] ? twoFactorRes.headers['set-cookie'].join('; ') : ''
                      }
                    };

                    const checkReq = http.request(checkOptions, (checkRes) => {
                      console.log(`✅ Final auth check response: ${checkRes.statusCode}`);

                      let checkData = '';
                      checkRes.on('data', (chunk) => checkData += chunk);

                      checkRes.on('end', () => {
                        try {
                          const checkResponse = JSON.parse(checkData);

                          if (checkRes.statusCode === 200 && checkResponse.authenticated && checkResponse.twoFactorVerified) {
                            console.log('✅ Full authentication (password + 2FA) working correctly!');
                            console.log('🎉 Admin panel should work now.');
                            resolve();
                          } else {
                            console.log('❌ Final authentication check failed');
                            reject(new Error('Final authentication check failed'));
                          }
                        } catch (e) {
                          console.log('❌ Failed to parse final auth response');
                          reject(e);
                        }
                      });
                    });

                    checkReq.on('error', (err) => {
                      console.error('❌ Final auth check failed:', err.message);
                      reject(err);
                    });

                    checkReq.end();
                  } else {
                    console.log('❌ 2FA verification failed');
                    reject(new Error('2FA verification failed'));
                  }
                } catch (e) {
                  console.log('❌ Failed to parse 2FA response');
                  reject(e);
                }
              });
            });

            twoFactorReq.on('error', (err) => {
              console.error('❌ 2FA request failed:', err.message);
              reject(err);
            });

            twoFactorReq.write(twoFactorData);
            twoFactorReq.end();
          } else {
            console.log('❌ Password authentication failed or 2FA not required');
            reject(new Error('Password authentication failed'));
          }
        } catch (e) {
          console.log('❌ Failed to parse login response');
          reject(e);
        }
      });
    });

    req.on('error', (err) => {
      console.error('❌ Login request failed:', err.message);
      reject(err);
    });

    req.write(loginData);
    req.end();
  });
}

testAdminAuth().catch(() => {
  console.log('💡 Make sure the dev server is running with: npm run dev');
  process.exit(1);
});