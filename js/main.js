/* =========================================
   PORTFOLIO JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    console.log("PORTFOLIO JS LOADED");


    /* =====================================
       DESCRIPTION DROPDOWNS
    ====================================== */

    var descriptionButtons =
        document.querySelectorAll(".description-button");

    console.log(
        "Description buttons found:",
        descriptionButtons.length
    );


    descriptionButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();
            event.stopPropagation();

            var card =
                button.closest(".project-card");

            if (!card) {
                return;
            }

            var isOpen =
                card.classList.contains("open");


            /* Close all other project descriptions */

            document
                .querySelectorAll(".project-card.open")
                .forEach(function (openCard) {

                    if (openCard !== card) {
                        openCard.classList.remove("open");
                    }

                });


            /* Open or close this description */

            if (isOpen) {

                card.classList.remove("open");

            } else {

                card.classList.add("open");

            }

        });

    });



    /* =====================================
       IMAGE VIEWER (LIGHTBOX)
       Click a project image to see it large.
    ====================================== */

    var lightbox =
        document.createElement("div");

    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Image viewer");

    lightbox.innerHTML =
        '<button class="lightbox-close" type="button" aria-label="Close image viewer">&times;</button>' +
        '<button class="lightbox-arrow lightbox-prev" type="button" aria-label="Previous image">&#8249;</button>' +
        '<figure class="lightbox-figure">' +
            '<img class="lightbox-image" alt="">' +
            '<figcaption class="lightbox-caption"></figcaption>' +
        '</figure>' +
        '<button class="lightbox-arrow lightbox-next" type="button" aria-label="Next image">&#8250;</button>';

    document.body.appendChild(lightbox);


    var lightboxImage =
        lightbox.querySelector(".lightbox-image");

    var lightboxCaption =
        lightbox.querySelector(".lightbox-caption");

    var lightboxClose =
        lightbox.querySelector(".lightbox-close");

    /* What the viewer is showing: images, index, title, onClose */
    var lightboxState = null;


    function showLightboxImage(index) {

        var count = lightboxState.images.length;

        /* Wrap around at either end */
        lightboxState.index = (index + count) % count;

        var image = lightboxState.images[lightboxState.index];

        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;

        lightboxCaption.textContent =
            lightboxState.title +
            (count > 1
                ? "  ·  " + (lightboxState.index + 1) + " / " + count
                : "");

        lightbox.classList.toggle("single", count < 2);

    }


    function openLightbox(images, index, title, onClose) {

        lightboxState = {
            images: images,
            index: index,
            title: title,
            onClose: onClose,
            returnFocus: document.activeElement
        };

        showLightboxImage(index);

        lightbox.classList.add("open");
        document.body.classList.add("lightbox-open");

        lightboxClose.focus();

    }


    function closeLightbox() {

        if (!lightboxState) {
            return;
        }

        var state = lightboxState;
        lightboxState = null;

        lightbox.classList.remove("open");
        document.body.classList.remove("lightbox-open");
        lightboxImage.removeAttribute("src");

        /* Leave the card's carousel on the last image viewed */
        if (state.onClose) {
            state.onClose(state.images[state.index]);
        }

        if (state.returnFocus) {
            state.returnFocus.focus();
        }

    }


    lightboxClose.addEventListener("click", closeLightbox);

    lightbox
        .querySelector(".lightbox-prev")
        .addEventListener("click", function () {
            showLightboxImage(lightboxState.index - 1);
        });

    lightbox
        .querySelector(".lightbox-next")
        .addEventListener("click", function () {
            showLightboxImage(lightboxState.index + 1);
        });


    /* Clicking the dark background closes the viewer */

    lightbox.addEventListener("click", function (event) {

        if (
            event.target === lightbox ||
            event.target.classList.contains("lightbox-figure")
        ) {
            closeLightbox();
        }

    });


    /* Keyboard: Esc closes, arrows browse, Tab stays inside */

    document.addEventListener("keydown", function (event) {

        if (!lightboxState) {
            return;
        }

        if (event.key === "Escape") {

            closeLightbox();

        } else if (event.key === "ArrowRight") {

            showLightboxImage(lightboxState.index + 1);

        } else if (event.key === "ArrowLeft") {

            showLightboxImage(lightboxState.index - 1);

        } else if (event.key === "Tab") {

            var buttons = Array.prototype.filter.call(
                lightbox.querySelectorAll("button"),
                function (button) {
                    return button.offsetParent !== null;
                }
            );

            var position = buttons.indexOf(document.activeElement);
            var step = event.shiftKey ? -1 : 1;

            event.preventDefault();

            buttons[(position + step + buttons.length) % buttons.length].focus();

        }

    });



    /* =====================================
       IMAGE CAROUSELS
    ====================================== */

    var carousels =
        document.querySelectorAll(".carousel");

    console.log(
        "Carousels found:",
        carousels.length
    );


    carousels.forEach(function (carousel) {

        var track =
            carousel.querySelector(".carousel-track");

        /* Slides can be images or videos */

        var images =
            carousel.querySelectorAll(
                ".carousel-track img, .carousel-track video"
            );

        var previousButton =
            carousel.querySelector(".carousel-prev");

        var nextButton =
            carousel.querySelector(".carousel-next");

        var dotsContainer =
            carousel.querySelector(".carousel-dots");


        console.log(
            "Carousel:",
            images.length,
            "images"
        );


        /* Make sure everything exists */

        if (!track) {

            console.error(
                "Carousel is missing .carousel-track",
                carousel
            );

            return;

        }

        if (!previousButton) {

            console.error(
                "Carousel is missing .carousel-prev",
                carousel
            );

            return;

        }

        if (!nextButton) {

            console.error(
                "Carousel is missing .carousel-next",
                carousel
            );

            return;

        }


        if (images.length === 0) {

            console.error(
                "Carousel has no images",
                carousel
            );

            return;

        }


        var currentIndex = 0;



        /* =================================
           CREATE DOTS
        ================================== */

        if (dotsContainer) {

            images.forEach(function (image, index) {

                var dot =
                    document.createElement("button");

                dot.type = "button";

                dot.classList.add("carousel-dot");

                dot.setAttribute(
                    "aria-label",
                    "Go to image " + (index + 1)
                );


                if (index === 0) {

                    dot.classList.add("active");

                }


                dot.addEventListener(
                    "click",
                    function (event) {

                        event.preventDefault();

                        event.stopPropagation();

                        goToImage(index);

                    }
                );


                dotsContainer.appendChild(dot);

            });

        }


        var dots =
            dotsContainer
                ? dotsContainer.querySelectorAll(".carousel-dot")
                : [];



        /* =================================
           MOVE TO IMAGE
        ================================== */

        function goToImage(index) {

            if (images.length === 0) {
                return;
            }


            currentIndex = index;


            /*
             * Move the track horizontally.
             *
             * Image 1 = 0%
             * Image 2 = -100%
             * Image 3 = -200%
             */

            track.style.transform =
                "translateX(-" +
                (currentIndex * 100) +
                "%)";


            /* Pause any video that has slid out of view */

            images.forEach(function (slide, slideIndex) {

                if (
                    slide.tagName === "VIDEO" &&
                    slideIndex !== currentIndex &&
                    !slide.paused
                ) {

                    slide.pause();

                }

            });


            /* Update dots */

            dots.forEach(function (dot, dotIndex) {

                if (dotIndex === currentIndex) {

                    dot.classList.add("active");

                } else {

                    dot.classList.remove("active");

                }

            });

        }



        /* =================================
           NEXT BUTTON
        ================================== */

        nextButton.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                event.stopPropagation();


                console.log("NEXT CLICKED");


                currentIndex =
                    currentIndex + 1;


                if (
                    currentIndex >=
                    images.length
                ) {

                    currentIndex = 0;

                }


                goToImage(currentIndex);

            }
        );



        /* =================================
           PREVIOUS BUTTON
        ================================== */

        previousButton.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                event.stopPropagation();


                console.log("PREVIOUS CLICKED");


                currentIndex =
                    currentIndex - 1;


                if (currentIndex < 0) {

                    currentIndex =
                        images.length - 1;

                }


                goToImage(currentIndex);

            }
        );



        /* =================================
           KEYBOARD CONTROLS
        ================================== */

        carousel.setAttribute(
            "tabindex",
            "0"
        );


        carousel.addEventListener(
            "keydown",
            function (event) {

                /* Let arrow keys scrub a focused video instead */

                if (event.target.tagName === "VIDEO") {

                    return;

                }


                if (event.key === "ArrowRight") {

                    event.preventDefault();

                    currentIndex =
                        currentIndex + 1;


                    if (
                        currentIndex >=
                        images.length
                    ) {

                        currentIndex = 0;

                    }


                    goToImage(currentIndex);

                }


                if (event.key === "ArrowLeft") {

                    event.preventDefault();

                    currentIndex =
                        currentIndex - 1;


                    if (currentIndex < 0) {

                        currentIndex =
                            images.length - 1;

                    }


                    goToImage(currentIndex);

                }


                /* Enter opens the current image in the viewer */

                if (
                    event.key === "Enter" &&
                    event.target === carousel &&
                    images[currentIndex].tagName === "IMG"
                ) {

                    event.preventDefault();

                    images[currentIndex].click();

                }

            }
        );



        /* =================================
           CLICK TO ENLARGE
        ================================== */

        var card =
            carousel.closest(".project-card");

        var projectTitle =
            card && card.querySelector("h3")
                ? card.querySelector("h3").textContent.trim()
                : "";

        var imageSlides =
            Array.prototype.filter.call(images, function (slide) {
                return slide.tagName === "IMG";
            });


        imageSlides.forEach(function (image, imageIndex) {

            image.addEventListener("click", function () {

                openLightbox(
                    imageSlides,
                    imageIndex,
                    projectTitle,
                    function (lastImage) {
                        goToImage(
                            Array.prototype.indexOf.call(images, lastImage)
                        );
                    }
                );

            });

        });


        /* One-image projects don't need arrows or dots */

        if (images.length < 2) {

            carousel.classList.add("single");

        }


        /* Start at first image */

        goToImage(0);

    });



    /* =====================================
       SECTION COUNTS
       Shows "4 Projects" beside each section title.
    ====================================== */

    document
        .querySelectorAll(".portfolio-section")
        .forEach(function (section) {

            var count =
                section.querySelectorAll(".project-card").length;

            var header =
                section.querySelector(".section-header");

            if (header && count > 0) {

                header.setAttribute(
                    "data-count",
                    count + (count === 1 ? " Project" : " Projects")
                );

            }

        });


    var softwareHeader =
        document.querySelector(".software-section .section-header");

    var toolCount =
        document.querySelectorAll(".software-card").length;

    if (softwareHeader && toolCount > 0) {

        softwareHeader.setAttribute("data-count", toolCount + " Tools");

    }



    /* =====================================
       SCROLL REVEAL
       Projects rise gently into view. Skipped for
       visitors who prefer reduced motion.
    ====================================== */

    var prefersReducedMotion =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;


    if ("IntersectionObserver" in window && !prefersReducedMotion) {

        var revealItems =
            document.querySelectorAll(".project-card, .software-card");


        /* Stagger items that sit side by side in a row */

        revealItems.forEach(function (item) {

            var position =
                Array.prototype.indexOf.call(item.parentElement.children, item);

            item.style.transitionDelay = (position % 4) * 70 + "ms";

        });


        document.documentElement.classList.add("reveal-ready");


        var revealObserver =
            new IntersectionObserver(

                function (entries) {

                    entries.forEach(function (entry) {

                        if (!entry.isIntersecting) {
                            return;
                        }

                        var item = entry.target;

                        item.classList.add("is-visible");
                        revealObserver.unobserve(item);

                        /* Clear the stagger so hover effects aren't delayed */
                        setTimeout(function () {
                            item.style.transitionDelay = "";
                        }, 1000);

                    });

                },

                {
                    rootMargin: "0px 0px -8% 0px",
                    threshold: 0.05
                }

            );


        revealItems.forEach(function (item) {

            revealObserver.observe(item);

        });

    }



    /* =====================================
       SMOOTH NAVIGATION
    ====================================== */

    var navLinks =
        document.querySelectorAll(".nav-links a");


    navLinks.forEach(function (link) {

        link.addEventListener(
            "click",
            function (event) {

                var targetID =
                    link.getAttribute("href");


                if (
                    !targetID ||
                    targetID.charAt(0) !== "#"
                ) {

                    return;

                }


                var target =
                    document.querySelector(targetID);


                if (!target) {

                    return;

                }


                event.preventDefault();


                var navbar =
                    document.querySelector(".navbar");


                var navbarHeight =
                    navbar
                    ? navbar.offsetHeight
                    : 0;


                var targetPosition =
                    target.getBoundingClientRect().top
                    + window.scrollY
                    - navbarHeight
                    - 10;


                window.scrollTo({

                    top: targetPosition,

                    behavior: "smooth"

                });

            }
        );

    });



    /* =====================================
       ACTIVE NAVIGATION
    ====================================== */

    var sections =
        document.querySelectorAll(
            "main section[id]"
        );


    var observerOptions = {

        root: null,

        rootMargin: "-35% 0px -55% 0px",

        threshold: 0

    };


    var sectionObserver =
        new IntersectionObserver(

            function (entries) {

                entries.forEach(
                    function (entry) {

                        if (
                            !entry.isIntersecting
                        ) {

                            return;

                        }


                        var currentID =
                            entry.target.getAttribute(
                                "id"
                            );


                        navLinks.forEach(
                            function (link) {

                                link.classList.remove(
                                    "active"
                                );


                                if (
                                    link.getAttribute(
                                        "href"
                                    ) ===
                                    "#" + currentID
                                ) {

                                    link.classList.add(
                                        "active"
                                    );

                                }

                            }
                        );

                    }
                );

            },

            observerOptions

        );


    sections.forEach(function (section) {

        sectionObserver.observe(section);

    });



    /* =====================================
       CLOSE DESCRIPTIONS WHEN CLICKING
       OUTSIDE A PROJECT CARD
    ====================================== */

    document.addEventListener(
        "click",
        function (event) {

            var clickedInsideCard =
                event.target.closest(
                    ".project-card"
                );


            if (!clickedInsideCard) {

                document
                    .querySelectorAll(
                        ".project-card.open"
                    )
                    .forEach(
                        function (card) {

                            card.classList.remove(
                                "open"
                            );

                        }
                    );

            }

        }
    );

});