import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

/**
 * Deployment script for Tendd.
 * Usage: node deploy.js <trader-slug>
 */
async function deploy() {
  const slug = process.argv[2];
  if (!slug) {
    console.error('Error: Please provide a trader slug (e.g., pristine-plumbing)');
    process.exit(1);
  }

  console.log(`Starting deployment for: ${slug}`);

  // 1. Locate the trader data
  // In a real scenario, this might come from a database or a central store.
  // For now, we look for a JSON file in the current directory.
  const dataPath = path.resolve(`./trader-${slug}.json`);
  const fallbackPath = path.resolve(`./trader-plumber.json`); // Demo fallback

  let traderData;
  if (fs.existsSync(dataPath)) {
    traderData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  } else {
    console.warn(`Warning: Data for ${slug} not found at ${dataPath}. Using fallback for demonstration.`);
    traderData = JSON.parse(fs.readFileSync(fallbackPath, 'utf8'));
    traderData.slug = slug; // Override slug for the fallback
    traderData.businessName = `${slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')} (Demo)`;
  }

  // 2. Run the generator
  // We'll use the existing generate.js logic by calling it via CLI
  try {
    const tempJsonPath = path.resolve(`./temp-${slug}.json`);
    fs.writeFileSync(tempJsonPath, JSON.stringify(traderData));
    
    console.log('Building website...');
    execSync(`node generate.js ${tempJsonPath}`, { stdio: 'inherit' });
    
    fs.unlinkSync(tempJsonPath); // Clean up
  } catch (error) {
    console.error('Deployment failed during generation:', error);
    process.exit(1);
  }

  // 3. Routing/Output
  // The generator already outputs to ./output/<slug>
  // In production, Nginx is configured to serve from this directory.
  const outputDir = path.resolve(`./output/${slug}`);
  console.log(`\nSUCCESS: ${traderData.businessName} is live at https://${slug}.tenddapp.uk`);
  console.log(`Local files: ${outputDir}`);
}

deploy().catch(console.error);
