document.getElementById("tambah").onclick = function() {
    let isi = document.getElementById("tugas").value;
    let item = document.createElement("li");
    item.innerHTML = isi;
    document.getElementById("list").appendChild(item);
}