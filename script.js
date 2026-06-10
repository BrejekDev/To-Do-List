document.getElementById("tambah").onclick = function() {
        let isi = document.getElementById("tugas").value;
        let item = document.createElement("li");
            item.innerHTML = isi;
            if (isi === "") {
                    return;
                }
            document.getElementById("list").appendChild(item);
            document.getElementById("tugas").value = "";
        let hapus = document.createElement("button");
            hapus.innerHTML = "X";
            item.appendChild(hapus);
        hapus.onclick = function() {
            item.remove();
    }
}


