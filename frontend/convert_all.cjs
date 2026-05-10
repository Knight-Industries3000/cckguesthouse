const fs = require('fs');
const path = require('path');

function convertHtmlToJsx(htmlPath, componentName) {
    if (!fs.existsSync(htmlPath)) {
        console.log(`Skipping ${componentName}: File not found at ${htmlPath}`);
        return;
    }
    const content = fs.readFileSync(htmlPath, 'utf8');

    // Extract the body content
    const bodyMatch = content.match(/<body[^>]*>([\s\S]*?)<\/body>/);
    if (!bodyMatch) {
        console.error(`No body found in ${htmlPath}`);
        return;
    }

    let bodyContent = bodyMatch[1];

    // Basic JSX conversion
    bodyContent = bodyContent.replace(/class=/g, 'className=');
    bodyContent = bodyContent.replace(/for=/g, 'htmlFor=');
    bodyContent = bodyContent.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');

    const selfClose = (tag, text) => {
        const regex = new RegExp(`<(${tag}[^>]*?)(?<!/)>`, 'g');
        return text.replace(regex, '<$1/>');
    };

    bodyContent = selfClose('img', bodyContent);
    bodyContent = selfClose('input', bodyContent);
    bodyContent = selfClose('br', bodyContent);
    bodyContent = selfClose('hr', bodyContent);

    // Style string -> style object
    bodyContent = bodyContent.replace(/style="font-variation-settings: 'FILL' 1;"/g, "style={{ fontVariationSettings: \"'FILL' 1\" }}");
    
    // Replace $ with NAD
    bodyContent = bodyContent.replace(/\$(\d+)/g, 'NAD $1');

    const jsx = `import React from 'react';
import { Link } from 'react-router-dom';

const ${componentName} = () => {
  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden">
${bodyContent}
    </div>
  );
};

export default ${componentName};
`;

    const pagesDir = path.join(__dirname, 'src', 'pages');
    if (!fs.existsSync(pagesDir)) {
        fs.mkdirSync(pagesDir, { recursive: true });
    }

    fs.writeFileSync(path.join(pagesDir, `${componentName}.tsx`), jsx, 'utf8');
    console.log(`Generated ${componentName}.tsx successfully`);
}

const files = [
    { file: 'room-listings.html', name: 'RoomListings' },
    { file: 'room-details.html', name: 'RoomDetails' },
    { file: 'booking-form.html', name: 'Booking' },
    { file: 'booking-confirmation.html', name: 'BookingConfirmation' }
];

files.forEach(f => {
    const htmlPath = path.join(__dirname, 'stitch_designs', f.file);
    convertHtmlToJsx(htmlPath, f.name);
});
