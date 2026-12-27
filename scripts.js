// 1. Connect to Firebase with your project's config
const firebaseConfig = {
    apiKey: "AIzaSyAEboNdAujW-vwiidJjfHFTcin7KksznLE",
    authDomain: "my-tree-1ce75.firebaseapp.com",
    databaseURL: "https://my-tree-1ce75-default-rtdb.firebaseio.com",
    projectId: "my-tree-1ce75",
    storageBucket: "my-tree-1ce75.firebasestorage.app",
    messagingSenderId: "958799286890",
    appId: "1:958799286890:web:b2eaca649f2aef434c7013"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

// 2. Grab all HTML elements by ID
const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");

const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");

const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

// 3. Variables that track state
const treeImage = document.getElementById("treeImage");
let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;

// 4. Function to display a gift on the tree
function showGift(gift) {
    const image = document.createElement("img");
    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";

    image.addEventListener("click", function () {
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readBox.showModal();
    });

    tree.appendChild(image);

    giftCount = giftCount + 1;
        if (giftCount === 1) {
        count.textContent = "1 gift!";
        } else {
        count.textContent = giftCount + " gifts!";
}
    const glow = Math.min(10 + giftCount * 4, 70);
        treeImage.style.filter = "drop-shadow(0 0 " + glow + "px #f4c97a)";
}

// 5. Listen for live updates from Firebase
notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});

// 6. Start and cancel placing mode
hangButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});

function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", stopPlacing);

// 7. Calculate tap coordinates on the tree
tree.addEventListener("click", function (event) {
    if (!placing) return;

    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);

    stopPlacing();
    writeBox.showModal();
});

// 8. Submit new gift to Firebase
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='gift']:checked").value;
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();

    if (name === "" || message === "") {
     alert("write a name and a message first :]");
        return;
}

notebook.push({
    name: name,
    message: message,
    picture: picture,
    x: tapX,
    y: tapY
});

    messageInput.value = "";
    writeBox.close();
});

// 9. Close pop-ups
formCancel.addEventListener("click", function () {
    writeBox.close();
});

closeButton.addEventListener("click", function () {
    readBox.close();
});
