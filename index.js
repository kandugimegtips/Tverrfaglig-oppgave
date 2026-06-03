<<<<<<< HEAD
const images = [

  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"

];

let current = 0;

const slide = document.getElementById("slide");

setInterval(() => {

  slide.style.opacity = 0;

  setTimeout(() => {

    current = (current + 1) % images.length;

    slide.src = images[current];

    slide.style.opacity = 1;

  }, 300);

}, 3500);

const video = slides[i].querySelector('video');
if (video) video.pause();
=======
const images = [

  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"

];

let current = 0;

const slide = document.getElementById("slide");

setInterval(() => {

  slide.style.opacity = 0;

  setTimeout(() => {

    current = (current + 1) % images.length;

    slide.src = images[current];

    slide.style.opacity = 1;

  }, 300);

}, 3500);
>>>>>>> d9fbec57aa735ab832807ade5ab8b5dfcff36853
