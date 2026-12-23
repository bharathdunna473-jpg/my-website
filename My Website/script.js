
const preview = document.querySelector(".preview");

const video = preview.querySelector("video");

// When mouse enters the picture
preview.addEventListener("mouseenter", function() {

    video.currentTime = 0;

    video.play().catch(function(error) {
        console.log("Video cannot play:", error);
    });

});

// When mouse leaves the picture
preview.addEventListener("mouseleave", function() {

    video.pause();

    video.currentTime = 0;

});
