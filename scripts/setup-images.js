const fs = require('fs');
const path = require('path');
const https = require('https');

const colleges = [
    { name: "iitm.svg", url: "https://upload.wikimedia.org/wikipedia/en/6/69/IIT_Madras_Logo.svg" },
    { name: "anna.png", url: "https://www.annauniv.edu/images/logo.png" }, // Official
    { name: "nitt.png", url: "https://upload.wikimedia.org/wikipedia/en/4/4e/NIT_Trichy_Logo.png" },
    { name: "vit.png", url: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c5/Vellore_Institute_of_Technology_seal_2017.svg/300px-Vellore_Institute_of_Technology_seal_2017.svg.png" }, // PNG fallback
    { name: "srm.png", url: "https://upload.wikimedia.org/wikipedia/en/f/fe/Srmseal.png" },
    { name: "amrita.png", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Amrita_Vishwa_Vidyapeetham_Logo.svg/1024px-Amrita_Vishwa_Vidyapeetham_Logo.svg.png" },
    { name: "psg.png", url: "https://upload.wikimedia.org/wikipedia/en/5/5e/PSG_College_of_Technology_logo.png" },
    { name: "ssn.png", url: "https://upload.wikimedia.org/wikipedia/en/8/87/SSN_College_of_Engineering_Logo.png" },
    { name: "sastra.png", url: "https://upload.wikimedia.org/wikipedia/en/e/e3/Shanmugha_Arts_Science_Technology_and_Research_Academy_logo.png" }
];

const destDir = path.join(__dirname, '..', 'public', 'colleges');

colleges.forEach(college => {
    // skip if exists
    // if (fs.existsSync(path.join(destDir, college.name))) return;

    const file = fs.createWriteStream(path.join(destDir, college.name));
    https.get(college.url, {
        headers: { 'User-Agent': 'Mozilla/5.0' },
        timeout: 10000
    }, response => {
        if (response.statusCode === 200) {
            response.pipe(file);
            file.on('finish', () => {
                file.close();
                console.log(`Downloaded ${college.name}`);
            });
        } else if (response.statusCode === 301 || response.statusCode === 302) {
            console.log(`Redirect for ${college.name} to ${response.headers.location}`);
            // Naive redirect follow
            https.get(response.headers.location, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
                res.pipe(file);
                file.on('finish', () => { file.close(); console.log(`Downloaded ${college.name} (after redirect)`); });
            });
        }
        else {
            console.error(`Failed to download ${college.name}: Status ${response.statusCode}`);
            file.close();
        }
    }).on('error', err => {
        fs.unlink(path.join(destDir, college.name), () => { }); // ignore err
        console.error(`Error downloading ${college.name}: ${err.message}`);
    });
});
