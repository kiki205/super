const correctPIN = "123456"; // ganti PIN Anda

function checkPIN() {
    const input = document.getElementById("pin").value;

    if (input === correctPIN) {
        document.getElementById("lock-screen").style.display = "none";

        const c = setTimeout(() => {
            document.body.classList.remove("not-loaded");
            clearTimeout(c);
        }, 1000);

        const music = document.getElementById("music");

        setTimeout(() => {
            music.play();
        }, 1500);

    } else {
        document.getElementById("error").innerHTML = "PIN salah ❌";
    }
}