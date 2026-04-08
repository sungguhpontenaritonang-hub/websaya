document.getElementById('tampilkanBtn').onclick = function() {
    var nama = document.getElementById('nama').value.trim();
    if (nama === "") {
        nama = "(tidak diisi)";
    }
    var gender = "";
    var radios = document.getElementsByName('gender');
    for (var i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            gender = radios[i].value;
            break;
        }
    }
    if (gender === "") {
        gender = "(belum dipilih)";
    }
    var setuju = document.getElementById('setuju').checked ? "Ya" : "Tidak";
    var hasilText = "Nama: " + nama + "\nJenis Kelamin: " + gender + "\nSetuju: " + setuju;
    document.getElementById('hasil').innerText = hasilText;
};