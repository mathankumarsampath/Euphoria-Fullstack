const fs = require('fs');
const path = require('path');

const root = path.resolve('src');

const dirsToCreate = [
    path.join(root, 'context'),
    path.join(root, 'routes'),
    path.join(root, 'components', 'layout'),
    path.join(root, 'components', 'sections')
];

const moves = [
    { from: path.join(root, 'services', 'ProductApi.jsx'), to: path.join(root, 'context', 'ProductContext.jsx') },
    { from: path.join(root, 'services', 'Routing.jsx'), to: path.join(root, 'routes', 'AppRoutes.jsx') },
    { from: path.join(root, 'components', 'Header.jsx'), to: path.join(root, 'components', 'layout', 'Header.jsx') },
    { from: path.join(root, 'components', 'Footer.jsx'), to: path.join(root, 'components', 'layout', 'Footer.jsx') }
];

// 1. Create Directories
dirsToCreate.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        console.log(`Created directory: ${dir}`);
    }
});

// 2. Perform explicit moves
moves.forEach(m => {
    if (fs.existsSync(m.from)) {
        fs.renameSync(m.from, m.to);
        console.log(`Moved: ${m.from} -> ${m.to}`);
    } else {
        console.warn(`File not found: ${m.from}`);
    }
});

// 3. Move screens to sections
const screensDir = path.join(root, 'screens');
const sectionsDir = path.join(root, 'components', 'sections');

if (fs.existsSync(screensDir)) {
    const files = fs.readdirSync(screensDir);
    files.forEach(file => {
        if (file.endsWith('.jsx')) {
            const fromPath = path.join(screensDir, file);
            const toPath = path.join(sectionsDir, file);
            fs.renameSync(fromPath, toPath);
            console.log(`Moved screen: ${file} -> sections/`);
        }
    });
}

console.log('Restructuring complete.');
