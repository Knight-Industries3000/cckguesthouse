import os
import re

html_path = 'stitch_designs/homepage.html'
with open(html_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Extract the body content
body_match = re.search(r'<body[^>]*>(.*?)</body>', content, re.DOTALL)
if not body_match:
    print('No body found')
    exit(1)

body_content = body_match.group(1)

# Basic JSX conversion
# 1. class -> className
body_content = body_content.replace('class=', 'className=')
# 2. for -> htmlFor
body_content = body_content.replace('for=', 'htmlFor=')
# 3. HTML comments to JSX comments
body_content = re.sub(r'<!--(.*?)-->', r'{/*\1*/}', body_content, flags=re.DOTALL)

# 4. Self close tags: img, input, br, hr
def self_close(tag, text):
    return re.sub(r'<(' + tag + r'[^>]*?)(?<!/)>', r'<\1/>', text)

body_content = self_close('img', body_content)
body_content = self_close('input', body_content)
body_content = self_close('br', body_content)
body_content = self_close('hr', body_content)

# 5. style string -> style object
body_content = body_content.replace("style=\"font-variation-settings: 'FILL' 1;\"", "style={{ fontVariationSettings: \"'FILL' 1\" }}")

# Ensure header gets extracted out cleanly or just slice from after header
# The HTML has a TopAppBar section. Let's just strip the header and use the rest if needed, or replace the whole thing.
# For simplicity, we just inject the body inside the component return.

jsx = f"""import React from 'react';

const Home = () => {{
  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden">
{body_content}
    </div>
  );
}};

export default Home;
"""

os.makedirs('src/pages', exist_ok=True)
with open('src/pages/Home.tsx', 'w', encoding='utf-8') as f:
    f.write(jsx)
print('Generated Home.tsx successfully')
