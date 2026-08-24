/**
 * Generates a lightweight third-party license inventory from package.json.
 * Run: npm run licenses
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

const deps = {
  ...pkg.dependencies,
  ...pkg.devDependencies,
};

const knownLicenses = {
  react: 'MIT',
  'react-native': 'MIT',
  axios: 'MIT',
  formik: 'Apache-2.0',
  yup: 'MIT',
  i18next: 'MIT',
  'react-i18next': 'MIT',
  nativewind: 'MIT',
  tailwindcss: 'MIT',
  '@reduxjs/toolkit': 'MIT',
  'react-redux': 'MIT',
  'redux-persist': 'MIT',
  'pusher-js': 'MIT',
  'date-fns': 'MIT',
  'moment-timezone': 'MIT',
  'lucide-react-native': 'ISC',
  '@gorhom/bottom-sheet': 'MIT',
  '@react-native-firebase/app': 'Apache-2.0',
  '@react-native-firebase/messaging': 'Apache-2.0',
};

const rows = Object.keys(deps)
  .sort()
  .map(name => {
    const version = deps[name];
    let license = knownLicenses[name] || 'SEE_PACKAGE';
    try {
      const depPkgPath = path.join(root, 'node_modules', name, 'package.json');
      if (fs.existsSync(depPkgPath)) {
        const depPkg = JSON.parse(fs.readFileSync(depPkgPath, 'utf8'));
        license = depPkg.license || license;
        if (typeof license === 'object') {
          license = license.type || JSON.stringify(license);
        }
      }
    } catch {
      // keep fallback
    }
    return { name, version, license };
  });

const outDir = path.join(root, 'docs');
const reportPath = path.join(outDir, 'licenses-report.json');
fs.writeFileSync(reportPath, JSON.stringify({ generatedAt: new Date().toISOString(), packages: rows }, null, 2));

const mdPath = path.join(outDir, 'THIRD_PARTY_LICENSES.md');
const table = rows
  .map(r => `| \`${r.name}\` | ${r.version} | ${r.license} |`)
  .join('\n');

const md = `# Third-party license compliance

Auto-generated inventory of direct dependencies. Application code is MIT — see root \`LICENSE\`.

## Regenerate

\`\`\`bash
npm run licenses
\`\`\`

Generated: ${new Date().toISOString()}

## Direct dependencies

| Package | Version | License |
|---------|---------|---------|
${table}

## Compliance checklist

- [x] Application \`LICENSE\` present (MIT)
- [x] Dependency inventory generated from \`package.json\` / \`node_modules\`
- [ ] Legal review of copyleft packages before closed-source redistribution
- [ ] Store listing privacy policy covers location, camera, notifications
`;

fs.writeFileSync(mdPath, md);
console.log(`Wrote ${reportPath} and updated ${mdPath} (${rows.length} packages)`);
