const links = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll(".section");

links.forEach(link => {

  link.addEventListener("click", function(e){

    e.preventDefault();

    // hapus active navbar
    links.forEach(nav => nav.classList.remove("active"));

    // tambah active navbar
    this.classList.add("active");

    // ambil id section
    const target = this.getAttribute("href");

    // sembunyikan semua section
    sections.forEach(section => {
      section.classList.remove("active-section");
    });

    // tampilkan section target
    document.querySelector(target)
      .classList.add("active-section");

  });

});