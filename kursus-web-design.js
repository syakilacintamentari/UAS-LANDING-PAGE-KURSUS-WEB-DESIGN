$(document).ready(function () {
  //membuka modal
  function bukaModal() {
    $("#daftarModal").css("display", "flex").hide().fadeIn(200);
  }

  //menutup modal
  function tutupModal() {
    $("#daftarModal").fadeOut(200);
  }

  //tombol daftar di navbar dan hero
  $("#btnDaftar, #navDaftar").click(function (e) {
    e.preventDefault();
    bukaModal();
  });

  //tombol close modal
  $(".close").click(tutupModal);

  // Tutup modal jika klik di luar modal-content
  $(window).click(function (e) {
    if ($(e.target).is("#daftarModal")) {
      tutupModal();
    }
  });

  // Validasi form pendaftaran
  $("#RegistrationForm").submit(function (e) {
    e.preventDefault();

    let nama = $("#nama").val().trim();
    let email = $("#email").val().trim();
    let valid = true;

    // Reset pesan error
    $(".error-text").hide().text("");

    // Validasi nama
    if (nama === "") {
      $("#namaError").text("Nama wajib diisi").fadeIn(200);
      valid = false;
    }

    // Validasi email
    if (email === "") {
      $("#emailError").text("Email wajib diisi").fadeIn(200);
      valid = false;
    } else {
      // Regex sederhana untuk email
      let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        $("#emailError").text("Format email tidak valid").fadeIn(200);
        valid = false;
      }
    }

    // Jika validasi gagal, hentikan submit
    if (!valid) return;

    // Alert pendaftaran berhasil
    alert(
      "Pendaftaran berhasil. Terimakasih! Dan selamat belajar, " + nama + "!"
    );

    // Reset form dan tutup modal
    this.reset();
    tutupModal();
  });
});
