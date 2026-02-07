const fs = require('fs');
const path = require('path');

const src = 'C:\\Users\\Raja\\OneDrive\\Desktop\\ZAPSTERS PROJECTS\\Skillquest\\src\\components\\Navbar.tsx';
const dest = 'C:\\Users\\Raja\\OneDrive\\Desktop\\ZAPSTERS PROJECTS\\phoenix\\temp_navbar.tsx';

try {
    fs.copyFileSync(src, dest);
    console.log('Success');
} catch (e) {
    console.error(e);
}
