const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const http = require('http');

const BASE_URL = 'http://localhost:3000';
const CAPTURE_DIR = path.join(__dirname, 'capture');

// All routes to check based on the app structure
const routes = [
  '/',
  '/admin',
  '/analytics',
  '/analytics?view=cohorts',
  '/analytics?view=funnels',
  '/audience',
  '/campaign',
  '/campaign/create',
  '/cdp',
  '/content',
  '/contracts',
  '/customer360',
  '/customers',
  '/customers/merge',
  '/datalog',
  '/journey',
  '/leads',
  '/metrics',
  '/pipeline',
  '/quotes',
  '/renewals',
  '/roadmap',
  '/setup',
  '/setup?tab=schemas',
  '/setup?tab=consent',
  '/setup?tab=users',
  '/support',
  '/support?tab=sla',
  '/support?tab=satisfaction',
];

// Check if server is running
function checkServer() {
  return new Promise((resolve, reject) => {
    const req = http.get(BASE_URL, (res) => {
      resolve(res.statusCode === 200);
    });
    req.on('error', () => {
      reject(new Error('Server is not running on localhost:3000'));
    });
    req.setTimeout(5000, () => {
      req.destroy();
      reject(new Error('Server connection timeout'));
    });
  });
}

// Sanitize filename from path
function sanitizeFilename(path) {
  return path
    .replace(/^\//, '')
    .replace(/\//g, '-')
    .replace(/\?/g, '_')
    .replace(/=/g, '-')
    .replace(/[^a-zA-Z0-9_-]/g, '_') || 'index';
}

// Create capture directory if it doesn't exist
if (!fs.existsSync(CAPTURE_DIR)) {
  fs.mkdirSync(CAPTURE_DIR, { recursive: true });
}

async function checkLinksAndCapture() {
  console.log('Checking if server is running...');
  
  try {
    await checkServer();
    console.log('✓ Server is running on localhost:3000\n');
  } catch (error) {
    console.error('✗ Error:', error.message);
    console.error('\nPlease start the server with: npm run dev');
    process.exit(1);
  }

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const results = {
    successful: [],
    failed: [],
    brokenLinks: [],
    screenshots: []
  };

  console.log(`Checking ${routes.length} routes and capturing screenshots...\n`);

  for (const route of routes) {
    const fullUrl = `${BASE_URL}${route}`;
    const page = await browser.newPage();
    
    try {
      console.log(`Checking: ${fullUrl}`);
      
      // Set viewport size
      await page.setViewport({ width: 1920, height: 1080 });
      
      // Navigate to page
      const response = await page.goto(fullUrl, {
        waitUntil: 'networkidle2',
        timeout: 30000
      });

      const statusCode = response.status();
      
      if (statusCode >= 200 && statusCode < 400) {
        // Wait a bit for content to load
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Capture screenshot
        const filename = sanitizeFilename(route) + '.png';
        const screenshotPath = path.join(CAPTURE_DIR, filename);
        await page.screenshot({
          path: screenshotPath,
          fullPage: true
        });
        
        results.successful.push({
          route,
          statusCode,
          screenshot: filename
        });
        results.screenshots.push(filename);
        
        console.log(`  ✓ Success (${statusCode}) - Screenshot: ${filename}`);
        
        // Check for broken links on the page using HTTP requests (faster)
        const pageLinks = await page.evaluate(() => {
          const links = Array.from(document.querySelectorAll('a[href]'));
          const linkData = [];
          
          links.forEach(link => {
            const href = link.getAttribute('href');
            if (href && !href.startsWith('#') && !href.startsWith('mailto:') && !href.startsWith('tel:')) {
              // Only check internal links (relative paths)
              if (href.startsWith('/')) {
                linkData.push({
                  href,
                  text: link.textContent.trim().substring(0, 50)
                });
              }
            }
          });
          
          return linkData;
        });
        
        // Verify each link using HTTP requests (faster than navigation)
        const brokenLinks = [];
        const checkedLinks = new Set();
        
        for (const link of pageLinks) {
          // Skip if already checked
          if (checkedLinks.has(link.href)) continue;
          checkedLinks.add(link.href);
          
          try {
            const linkUrl = `${BASE_URL}${link.href}`;
            const linkResponse = await new Promise((resolve) => {
              const req = http.get(linkUrl, (res) => {
                resolve(res.statusCode);
              });
              req.on('error', () => resolve(null));
              req.setTimeout(5000, () => {
                req.destroy();
                resolve(null);
              });
            });
            
            if (!linkResponse || linkResponse >= 400) {
              brokenLinks.push({
                href: link.href,
                text: link.text,
                statusCode: linkResponse || 'TIMEOUT/ERROR'
              });
            }
          } catch (error) {
            brokenLinks.push({
              href: link.href,
              text: link.text,
              statusCode: 'ERROR',
              error: error.message
            });
          }
        }
        
        if (brokenLinks.length > 0) {
          results.brokenLinks.push({
            page: route,
            links: brokenLinks
          });
        }
        
      } else {
        results.failed.push({
          route,
          statusCode,
          error: `HTTP ${statusCode}`
        });
        console.log(`  ✗ Failed (${statusCode})`);
        
        // Still capture screenshot of error page
        const filename = sanitizeFilename(route) + '_error.png';
        const screenshotPath = path.join(CAPTURE_DIR, filename);
        await page.screenshot({
          path: screenshotPath,
          fullPage: true
        });
        results.screenshots.push(filename);
      }
      
    } catch (error) {
      results.failed.push({
        route,
        error: error.message
      });
      console.log(`  ✗ Error: ${error.message}`);
      
      // Capture screenshot of error
      try {
        const filename = sanitizeFilename(route) + '_error.png';
        const screenshotPath = path.join(CAPTURE_DIR, filename);
        await page.screenshot({
          path: screenshotPath,
          fullPage: true
        });
        results.screenshots.push(filename);
      } catch (screenshotError) {
        console.log(`    Could not capture screenshot: ${screenshotError.message}`);
      }
    } finally {
      await page.close();
    }
  }

  await browser.close();

  // Generate report
  console.log('\n' + '='.repeat(60));
  console.log('SUMMARY REPORT');
  console.log('='.repeat(60));
  console.log(`\nTotal routes checked: ${routes.length}`);
  console.log(`✓ Successful: ${results.successful.length}`);
  console.log(`✗ Failed: ${results.failed.length}`);
  console.log(`📸 Screenshots captured: ${results.screenshots.length}`);
  
  if (results.failed.length > 0) {
    console.log('\nFailed Routes:');
    results.failed.forEach(item => {
      console.log(`  - ${item.route}: ${item.error || item.statusCode}`);
    });
  }
  
  if (results.brokenLinks.length > 0) {
    console.log('\n⚠️  BROKEN LINKS FOUND:');
    results.brokenLinks.forEach(item => {
      console.log(`\n  Page: ${item.page}`);
      item.links.forEach(link => {
        console.log(`    ✗ ${link.href} (${link.text || 'no text'}) - Status: ${link.statusCode}`);
      });
    });
  } else {
    console.log('\n✓ No broken links found!');
  }
  
  console.log(`\n📁 Screenshots saved to: ${CAPTURE_DIR}`);
  console.log('\nScreenshots:');
  results.screenshots.forEach(filename => {
    console.log(`  - ${filename}`);
  });
  
  // Save detailed report to JSON
  const reportPath = path.join(CAPTURE_DIR, 'report.json');
  fs.writeFileSync(reportPath, JSON.stringify(results, null, 2));
  console.log(`\n📄 Detailed report saved to: ${reportPath}`);
  
  return results;
}

// Run the check
checkLinksAndCapture()
  .then(() => {
    console.log('\n✓ Check completed!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n✗ Fatal error:', error);
    process.exit(1);
  });
