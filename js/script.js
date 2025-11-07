window.onload = function () {
  Swal.fire({
    title: "Hi! Siapa nama kamu?",
    input: "text",
    inputPlaceholder: "Masukkan nama kamu...",
    confirmButtonText: "OK",
    allowOutsideClick: false,
    allowEscapeKey: false,
    inputValidator: (value) => {
      if (!value) {
        return "Nama tidak boleh kosong!";
      }
    },
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire({
        title: `Selamat Datang, ${result.value}!`,
        icon: "success",
        confirmButtonText: "Tutup",
      });
    }
  });
};

document
  .getElementById("formMessage")
  .addEventListener("submit", function (event) {
    event.preventDefault(); // supaya tidak reload halaman

    let email = document.getElementById("email").value;
    let gender = document.getElementById("gender").value;
    let message = document.getElementById("message").value;

    if (email === "" || gender === "" || message === "") {
      alert("Mohon untuk diisi!");
      return;
    }

    document.getElementById("result").innerHTML = `
        <h3>Hasil Input:</h3>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Jenis Kelamin:</strong> ${gender}</p>
        <p><strong>Pesan:</strong> ${message}</p>
    `;
  });
