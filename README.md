# ARED website

A plain website: no build step and no running cost.

## Put it online with GitHub Pages
1. On github.com, create a new **public** repository, for example `ared`.
2. Choose **uploading an existing file**, drag in everything inside this folder, and commit.
3. Open **Settings > Pages**. Under Branch choose `main` and `/ (root)`, then Save.
4. After a minute or two the site is at `https://YOUR-USERNAME.github.io/ared/`.

A public repository can be read by anyone, history included. Never upload drawings, price lists or anything with an address.

## Change something
Everything you will want to change is in `site.js`: WhatsApp number, Instagram and projects. Edit it on GitHub with the pencil icon and commit.

To add a project, copy one block in `projects`, change it, and add its picture to `img`. Cards show in the order they are listed. Leave `image` empty and the site draws one.

High-rises: add the RERA number in `rera` before the project goes online. To hold a project back, delete its block.

## Buyer's guide
The page is in the `desk` folder. Its news and listings are in `desk/updates.js`.

## Priority list
In `site.js`, The Regent has a `priority` part. Add a floor number to `taken` once it is promised, e.g. `taken: [2]`. Delete the whole part to close the list. Any upcoming four-floor project can have one.

## Rule
The office address in `site.js` is the only address on the site. For homes, publish the sector only. Never the block, pocket, plot number or street address, in text, file names or pictures (check house numbers and boards in photos).

## Picture shown when the link is shared
Once you know the site address, change `img/share.jpg` in the `og:image` line of `index.html` to the full address of that picture.

## Know where a lead came from
Add `?from=instagram` or `?from=board` to the link you share. It appears in the WhatsApp message.

## Pictures
The site keeps small phone-sized copies (`-640`, `-1080`, `-1600.webp`) of its built-in pictures. A new picture works without them, but keep it under about 300 KB. If you replace a built-in picture, use a new file name.
