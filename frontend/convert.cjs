const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, 'stitch_designs', 'homepage.html');
const content = fs.readFileSync(htmlPath, 'utf8');

// Extract the body content
const bodyMatch = content.match(/<body[^>]*>([\s\S]*?)<\/body>/);
if (!bodyMatch) {
    console.error('No body found');
    process.exit(1);
}

let bodyContent = bodyMatch[1];

// Basic JSX conversion
// 1. class -> className
bodyContent = bodyContent.replace(/class=/g, 'className=');
// 2. for -> htmlFor
bodyContent = bodyContent.replace(/for=/g, 'htmlFor=');
// 3. HTML comments to JSX comments
bodyContent = bodyContent.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');

// 4. Self close tags: img, input, br, hr
const selfClose = (tag, text) => {
    const regex = new RegExp(`<(${tag}[^>]*?)(?<!/)>`, 'g');
    return text.replace(regex, '<$1/>');
};

bodyContent = selfClose('img', bodyContent);
bodyContent = selfClose('input', bodyContent);
bodyContent = selfClose('br', bodyContent);
bodyContent = selfClose('hr', bodyContent);

// 5. style string -> style object
bodyContent = bodyContent.replace(/style="font-variation-settings: 'FILL' 1;"/g, "style={{ fontVariationSettings: \"'FILL' 1\" }}");

const jsx = `import React from 'react';

const Home = () => {
  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden">
${bodyContent}
    </div>
  );
};

export default Home;
`;

const pagesDir = path.join(__dirname, 'src', 'pages');
if (!fs.existsSync(pagesDir)) {
    fs.mkdirSync(pagesDir, { recursive: true });
}

fs.writeFileSync(path.join(pagesDir, 'Home.tsx'), jsx, 'utf8');
console.log('Generated Home.tsx successfully');
