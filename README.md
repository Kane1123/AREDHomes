# ARED website

A plain website: no build step and no running cost.

## Put it online with GitHub Pages
1. On github.com, create a new **public** repository, for example `ared`.
2. Choose **uploading an existing file**, select every file and upload, and commit.
3. Open **Settings > Pages**. Under Branch choose `main` and `/ (root)`, then Save.
4. After a minute or two the site is at `https://YOUR-USERNAME.github.io/ared/`.

A public repository can be read by anyone, history included. Never upload drawings, price lists or anything with an address.

## Change something
Everything you will want to change is in `site.js`: WhatsApp number, Instagram and projects. Edit it on GitHub with the pencil icon and commit.

To add a project, copy one block in `projects`, change it, and upload its picture beside the other files. Cards show in the order they are listed. Leave `image` empty and the site draws one.

High-rises: add the RERA number in `rera` before the project goes online. To hold a project back, delete its block.

## Buyer's guide
The page is `guide.html`. Its news and listings are in `updates.js`.

## Floor plan
The plan, room sizes and 3D model of The Arches come from the architect's drawing and live in `plandata.js`. If the drawing changes, ask for that file to be redrawn. Never upload the architect's PDFs: they carry the address.

## Priority list
In `site.js`, The Regent has a `priority` part. Add a floor number to `taken` once it is promised, e.g. `taken: [2]`. Delete the whole part to close the list. Any upcoming four-floor project can have one.

## Rule
The office address in `site.js` is the only address on the site. For homes, publish the sector only. Never the block, pocket, plot number or street address, in text, file names or pictures (check house numbers and boards in photos).

## Know where a lead came from
Add `?from=instagram` or `?from=board` to the link you share. It appears in the WhatsApp message.

## Pictures
The site keeps small phone-sized copies (`-640`, `-1080`, `-1600.webp`) of its built-in pictures. A new picture works without them, but keep it under about 300 KB. If you replace a built-in picture, use a new file name.
