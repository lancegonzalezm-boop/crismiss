# gifting tree

A Christmas tree website where anyone can hang a gift with a message for me. Everyone who opens the page sees the same tree, and new gifts show up live without refreshing.

**Try it: https://lancegonzalezm-boop.github.io/crismiss/** 

<img width="1903" height="903" alt="image" src="https://github.com/user-attachments/assets/c3c156f7-e9e5-485a-947c-40d4a49466aa" />


## How to use it

1. Click **leave me a gift!**
2. Tap the spot on the tree where you want your gift to hang.
3. Pick a candy cane, a bell or a gingerbread man, then write your name and a message.
4. Click **hang gift on tree :D**

To read a message, click any gift on the tree. The gifts are tiny, so look closely.

Messages are public. Anyone who visits the page can read them.

## How it works

- **HTML** has the tree, the buttons and the two pop-ups (one to write a message, one to read it).
- **CSS** does the night sky, the falling snow and the pop-up styling. The snow is made of CSS gradients, not an image.
- **JavaScript** works out where you tapped as a percentage across and down the tree. That keeps each gift in the same spot on a phone and on a computer.
- **Firebase Realtime Database** stores each gift's name, message, picture and position, then sends new gifts to every open page.

The database rules let visitors add gifts but not edit or delete them. They also limit names to 30 characters and messages to 200.

## Run it yourself

1. Download this repo and open the folder in VS Code.
2. Install the Live Server extension and click **Go Live**.

This uses my database, so any gift you hang will show up on my real tree. To make your own, create a Firebase Realtime Database and replace `firebaseConfig` at the top of `scripts.js`.

## Credits

I drew the tree and the gifts. Made for Day 7 of Hack Club Advent, following their "Decorate my Tree" tutorial, which was inspired by [colormytree.me](https://colormytree.me/).
