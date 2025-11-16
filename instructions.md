## Step 1

In this folder, I would like you to scaffold a new WordPress plugin that extends the Wordpress Code block. The name of the plugin should be Copy Code.

The pluging should have the following structure:

- assets/
    - index.css
    - index.js
- copy-code.php
- readme.txt

I have already created the root plugin folder, and we are currently in it, so don't worry about that.

The block extension should: 

- Add a button below the block that says "Copy Code"
- When the button is clicked, the code should be copied to the clipboard
- A success message should be displayed

Here are a few more details:

- My name is CVHowlader
- The version of this plugin should be 1.0.0
- No functionality is required in the Editor, only the front-end
- Write the plugin using PHP and vanilla JavaScript if possible

Remember, you are NOT building a block, this is a block extension pluign. It should filter the front-end output of the Code block. This is important when enqueueing assets.

Stop here.

## Step 2

Now, I want this button to appear in the top right corner of the Code block. It should be hidden by default, and only visible when hovering over the block.

Let's also use an icon from the WordPress icon library instead of the word "Copy". When copying the code, the icon should change to a checkmark. Here is the SVG for each:

Copy:

```
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>
```

Checkmark:

```
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
```

Stop here.