import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

/**
 * Generates a website for a trader.
 * @param {Object} traderData - The raw data from onboarding.
 */
async function generateWebsite(traderData) {
  console.log(`\n--- Generating website for ${traderData.businessName} ---`);

  const templateDir = path.resolve('./website-template');
  const dataFile = path.join(templateDir, 'src/data/trader.json');
  const indexHtmlPath = path.join(templateDir, 'index.html');

  // 1. Restore index.html to a clean state first
  const cleanIndexHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title><!-- TITLE --></title>
    <meta name="description" content="<!-- DESCRIPTION -->" />
    <meta name="keywords" content="<!-- KEYWORDS -->" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;
  fs.writeFileSync(indexHtmlPath, cleanIndexHtml);

  // 2. Save data to the template
  fs.writeFileSync(dataFile, JSON.stringify(traderData, null, 2));

  // 3. Update index.html with SEO data
  let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  indexHtml = indexHtml.replace(/<!-- TITLE -->/g, traderData.seo?.title || traderData.businessName);
  indexHtml = indexHtml.replace(/<!-- DESCRIPTION -->/g, traderData.seo?.description || traderData.about);
  indexHtml = indexHtml.replace(/<!-- KEYWORDS -->/g, traderData.seo?.keywords || traderData.businessType);
  fs.writeFileSync(indexHtmlPath, indexHtml);

  // 4. Clean up template files
  console.log('Cleaning up template files...');
  execSync(`find ${templateDir} -type f -name "*" -not -path "*/node_modules/*" -exec sed -i '/\\/home\\/engine\\/.bashrc/d' {} +`);

  // 5. Build the site
  console.log('Running build...');
  execSync('npm run build', { cwd: templateDir, stdio: 'inherit' });

  // 6. Generate Sitemap
  console.log('Generating sitemap...');
  const domain = `https://${traderData.slug}.tenddapp.uk`;
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${domain}/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`;
  fs.writeFileSync(path.join(templateDir, 'dist/sitemap.xml'), sitemap);

  // 7. Move the output to a specific directory
  const outputDir = path.resolve(`./output/${traderData.slug}`);
  if (fs.existsSync(outputDir)) {
    fs.rmSync(outputDir, { recursive: true });
  }
  fs.mkdirSync(outputDir, { recursive: true });

  const distDir = path.join(templateDir, 'dist');
  execSync(`cp -R ${distDir}/* ${outputDir}/`);

  console.log(`DONE: Website generated at ${outputDir}`);
}

// Example usage
async function main() {
  const dataPath = process.argv[2];
  if (dataPath) {
    const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    await generateWebsite(data);
  } else {
    // Build all sample files
    const samples = [
      './trader-plumber.json',
      './trader-electrician.json',
      './trader-landscaper.json'
    ];
    for (const sample of samples) {
      if (fs.existsSync(sample)) {
        const data = JSON.parse(fs.readFileSync(sample, 'utf8'));
        await generateWebsite(data);
      }
    }
  }
}

main().catch(console.error);
