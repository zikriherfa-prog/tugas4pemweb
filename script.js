function myGame() {

    let userName = prompt("Masukkan nama kamu:");

    while (true) {

        let lanjut = confirm("Lanjutkan Bermain?");

        if (lanjut == true) {

            alert("Halo " + userName + ", selamat bermain!");

            let quest1 = prompt("2 + 2 = ?");

            if (quest1 == 4) {
                alert("Benar!");
            } else {
                alert("Yahh salah!");
                break;
            }

            let quest2 = prompt("9 x 12 = ?");

            if (quest2 == 108) {
                alert("Benar lagi!");
                alert("Horee " + userName + ", semua jawaban kamu benar!");
            } else {
                alert("Yahh salah!");
                break;
            }

        } else {
            alert(userName + ", kamu berhenti bermain.");
            break;
        }
    }
}

myGame();