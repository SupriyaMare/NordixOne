// document.addEventListener("DOMContentLoaded", function () {
//   const logoContainer = document.getElementById("client-logos");

//   // Number of client logos
//   const numberOfLogos = 3;

//   // Base path to the client logos
//   const basePath = "img/clients/";

//   // Create and append image elements
//   for (let i = 1; i <= numberOfLogos; i++) {
//     const itemDiv = document.createElement("div");
//     itemDiv.classList.add("item");

//     const img = document.createElement("img");
//     img.src = `${basePath}Logo${i}.png`;
//     img.alt = `client`;
//     img.classList.add("client-logo");

//     itemDiv.appendChild(img);
//     logoContainer.appendChild(itemDiv);
//   }

//   // Initialize the carousel (assuming you are using Owl Carousel)
//   $(".owl-carousel").owlCarousel({
//     loop: true,
//     margin: 10,
//     nav: true,
//     responsive: {
//       0: {
//         items: 1,
//       },
//       600: {
//         items: 3,
//       },
//       1000: {
//         items: 5,
//       },
//     },
//   });
// });
