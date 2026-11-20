const fs = require('fs');
const path = require('path');
const https = require('https');

const LOVABLE_TOKEN = "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJwcm9qZWN0X2lkIjoiZTAzZTFmMWMtNmY1MC00ZTFjLWFhMTItNTdjZWQ4MDMzZDY0IiwiYWNjZXNzX3R5cGUiOiJ2aWV3ZXIiLCJpc3MiOiJsb3ZhYmxlLWFwaSIsInN1YiI6ImUwM2UxZjFjLTZmNTAtNGUxYy1hYTEyLTU3Y2VkODAzM2Q2NCIsImF1ZCI6WyJsb3ZhYmxlLWFwcCJdLCJleHAiOjE3OTU0OTk4ODMsIm5iZiI6MTc5NTE1Njc2MSwiaWF0IjoxNzk1MTU2NzYxLCJqdGkiOiJiMmVkZDgzNi01N2ExLTQwODUtYTBmNi0xYTBkNDRmOTJjZDIifQ.hFW3zTN_p00gBDrF_RCsoVPIrLNR76oFSlLE17d_8FqQ53V5lFuDnU_4hj19AkE0L6Mn8iGFs0wZN5JNA5U9xeXWI3v9ecn-mKh5bM7qMGQjHJzngtQOL2-1WP4TUN1H3inHYE6f-OXVnXbMteqaBucnpl5q0m3QzDi7tSTvR0AJZTwAB8SMgivzNQsxDb7jx51_CHGN5JKMKbEmZm05O6LEc_8gnNWJZwemOgUCzAMJGPvVsvuuVl5lJu999RS_w9UtJYcJduNCkPLRsgL3w7KXI0GtRKKqqMyv5PxjCrC0Z201f8gjK5vO4GMGyQ94DOTXeG6J2ZgnutASgGHTnT_IR04fx9PXYaEQaSlndxUfLh9EtbBeR6W9xZhDZn9RT3pA4j9epUsy5iHb871HTmka95ctuHGKCwxSeQhSCuq7a162zk6XiTnSEAaLXX7pg3sTa5ZlC12w_BcwcQTkHOVrKo3ctBzd8k_UHXQ2X5xu243CWDHlvR7ZOOeCPt15";

const baseDir = path.join(process.cwd(), 'frontend', 'public', 'assets');

const images = [
  // Logos
  { target: "pooja-bhandar-emblem.png", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/__l5e/assets-v1/07464f89-b500-46fc-b79e-f9a294451e64/pooja-bhandar-emblem.png" },
  { target: "pooja-bhandar-lettering.png", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/__l5e/assets-v1/2502c89c-e7ef-47e0-b583-555619be9420/pooja-bhandar-lettering.png" },

  // Banners & Hero Slides
  { target: "sacred-home.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/sacred-home-BbUl2iOc.jpg" },
  { target: "fresh-flowers.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/fresh-flowers-DeWY_Pej.jpg" },
  { target: "hero-kit.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/hero-kit-DP21OZsq.jpg" },
  { target: "festival.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/festival-DU69W7c-.jpg" },
  { target: "hero-pandit.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/hero-pandit-B3Z-re8q.jpg" },

  // Category Thumbnails
  { target: "categories/samagri.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/samagri-ANrdzakf.jpg" },
  { target: "categories/pooja-kit.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/pooja-kit-B-_ulbeK.jpg" },
  { target: "categories/garland.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/garland-CiUz3bdU.jpg" },
  { target: "categories/priest-cloth.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/priest-cloth-CUJtGyAB.jpg" },
  { target: "categories/diwali-kit.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/diwali-kit-ZSvI7-Is.jpg" },

  // Products
  { target: "products/kumkum.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/kumkum-CzMeJtsW.jpg" },
  { target: "products/marigold-garland.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/marigold-garland-DkTCTYMw.jpg" },
  { target: "products/ganesh-pooja-kit.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/ganesh-pooja-kit-CBICz63A.jpg" },
  { target: "products/plain-white-pandit-clothing-set-border-gamcha.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/plain-white-pandit-clothing-set-border-gamcha-DGHsqQEG.jpg" },
  { target: "products/aasan-cloth.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/aasan-cloth-XMjvDMN1.jpg" },
  { target: "products/ganesh-flower-collection.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/ganesh-flower-collection-CBbR_DNS.jpg" },
  { target: "products/satyanarayan-pooja-kit.jpg", url: "https://id-preview--e03e1f1c-6f50-4e1c-aa12-57ced8033d64.lovable.app/assets/satyanarayan-pooja-kit-CpRhQLyL.jpg" }
];

let cookieJar = `__lovable_token=${LOVABLE_TOKEN}`;

function fetchWithAuth(url, redirectCount = 0) {
  return new Promise((resolve, reject) => {
    if (redirectCount > 5) return reject(new Error('Too many redirects'));

    const parsed = new URL(url);
    if (!parsed.searchParams.has('__lovable_token') && !cookieJar.includes('__cf_bm')) {
      parsed.searchParams.set('__lovable_token', LOVABLE_TOKEN);
    }

    const options = {
      hostname: parsed.hostname,
      path: parsed.pathname + parsed.search,
      headers: {
        'Cookie': cookieJar,
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://lovable.dev/',
        'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
      }
    };

    https.get(options, res => {
      // update cookies
      if (res.headers['set-cookie']) {
        const newCookies = res.headers['set-cookie'].map(c => c.split(';')[0]).join('; ');
        cookieJar += '; ' + newCookies;
      }

      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        let redirectUrl = res.headers.location;
        if (redirectUrl.startsWith('/')) {
          redirectUrl = `https://${parsed.hostname}${redirectUrl}`;
        }
        return resolve(fetchWithAuth(redirectUrl, redirectCount + 1));
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
      }
      resolve(res);
    }).on('error', reject);
  });
}

async function downloadFile(item) {
  const dest = path.join(baseDir, item.target);
  fs.mkdirSync(path.dirname(dest), { recursive: true });

  const res = await fetchWithAuth(item.url);
  return new Promise((resolve, reject) => {
    const fileStream = fs.createWriteStream(dest);
    res.pipe(fileStream);
    fileStream.on('finish', () => fileStream.close(resolve));
    fileStream.on('error', reject);
  });
}

(async () => {
  let success = 0;
  for (const item of images) {
    try {
      await downloadFile(item);
      const stat = fs.statSync(path.join(baseDir, item.target));
      console.log(`Saved: ${item.target} (${stat.size} bytes)`);
      success++;
    } catch (e) {
      console.error(`Error downloading ${item.target}:`, e.message);
    }
  }
  console.log(`\nResult: ${success}/${images.length} assets downloaded.`);
})();
