// 🔹 Конфиг Firebase (заменишь на свой, получишь на https://console.firebase.google.com)
const firebaseConfig = {
    apiKey: "AIza....",
    authDomain: "yourapp.firebaseapp.com",
    databaseURL: "https://yourapp.firebaseio.com",
    projectId: "yourapp",
    storageBucket: "yourapp.appspot.com",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abcdef"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Генерация ID
let myId = Math.random().toString(36).substr(2, 8);
document.getElementById("myId").textContent = myId;

// Подписка на входящие сообщения
db.ref("messages").on("child_added", (snapshot) => {
    let msg = snapshot.val();
    if (msg.to === myId || msg.to === "all") {
        let li = document.createElement("li");
        li.textContent = `[${msg.from}] ${msg.text}`;
        document.getElementById("chat").appendChild(li);
    }
});

// Отправка сообщения
function send() {
    let text = document.getElementById("msg").value;
    let to = document.getElementById("toId").value;
    db.ref("messages").push({
        from: myId,
        to: to || "all",
        text: text
    });
    document.getElementById("msg").value = "";
}