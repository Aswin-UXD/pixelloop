const http = require('http');

function testWebsite() {
  console.log('🧪 Testing Pixelloop Website...\n');

  return new Promise((resolve, reject) => {
    const req = http.get('http://localhost:3000', (res) => {
      let data = '';

      console.log(`✅ Server responded with status: ${res.statusCode}`);

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        // Basic checks
        const checks = [
          {
            name: 'Page title contains "Pixelloop"',
            pass: data.includes('<title>Pixelloop')
          },
          {
            name: 'Contains hero headline',
            pass: data.includes('Build a Digital Presence')
          },
          {
            name: 'Has navigation menu',
            pass: data.includes('href="#home"') && data.includes('href="#services"')
          },
          {
            name: 'Contains services section',
            pass: data.includes('Digital Branding') && data.includes('Social Media')
          },
          {
            name: 'Has contact form',
            pass: data.includes('type="text"') && data.includes('placeholder="John Doe"')
          },
          {
            name: 'Contains WhatsApp button',
            pass: data.includes('wa.me') || data.includes('WhatsApp')
          },
          {
            name: 'Has footer with copyright',
            pass: data.includes('Pixelloop Digital Agency') && data.includes('©')
          }
        ];

        console.log('\n📋 Test Results:');
        checks.forEach((check, index) => {
          const status = check.pass ? '✅' : '❌';
          console.log(`${status} ${check.name}`);
        });

        const passed = checks.filter(c => c.pass).length;
        const total = checks.length;

        console.log(`\n🎯 Overall: ${passed}/${total} tests passed`);

        if (passed === total) {
          console.log('🎉 All tests passed! Website is working correctly.');
        } else {
          console.log('⚠️  Some tests failed. Check the website manually.');
        }

        resolve();
      });
    });

    req.on('error', (err) => {
      console.error('❌ Failed to connect to website:', err.message);
      console.log('💡 Make sure the dev server is running with: npm run dev');
      reject(err);
    });

    req.setTimeout(10000, () => {
      console.error('❌ Request timed out');
      req.destroy();
      reject(new Error('Timeout'));
    });
  });
}

// Run the test
testWebsite().catch(() => {
  process.exit(1);
});