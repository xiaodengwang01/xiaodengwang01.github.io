const imageDialog = document.createElement("dialog");
imageDialog.className = "project-image-dialog";
imageDialog.setAttribute("aria-label", "图片预览");

const closeImage = document.createElement("button");
closeImage.type = "button";
closeImage.autofocus = true;
closeImage.textContent = "关闭";

const enlargedImage = document.createElement("img");
enlargedImage.alt = "";

imageDialog.append(closeImage, enlargedImage);
document.body.append(imageDialog);

if (document.body.classList.contains("portfolio-page")) {
    const viewport = document.createElement("div");
    viewport.className = "image-viewport";
    viewport.append(enlargedImage);
    const zoom = document.createElement("button");
    zoom.type = "button";
    zoom.textContent = "查看原图";
    imageDialog.prepend(zoom);
    imageDialog.append(viewport);

    enlargedImage.addEventListener("load", () => {
        zoom.hidden = enlargedImage.naturalWidth <= enlargedImage.clientWidth &&
            enlargedImage.naturalHeight <= enlargedImage.clientHeight;
    });
    zoom.addEventListener("click", () => {
        const originalSize = viewport.classList.toggle("original-size");
        zoom.textContent = originalSize ? "适应屏幕" : "查看原图";
    });
    imageDialog.addEventListener("close", () => {
        viewport.classList.remove("original-size");
        zoom.textContent = "查看原图";
    });
}

document.querySelectorAll(".project-image-button").forEach((button) => {
    button.addEventListener("click", () => {
        const original = button.querySelector("img");
        enlargedImage.src = original.currentSrc || original.src;
        enlargedImage.alt = original.alt;
        imageDialog.showModal();
    });
});

closeImage.addEventListener("click", () => imageDialog.close());
imageDialog.addEventListener("click", (event) => {
    if (event.target === imageDialog) {
        imageDialog.close();
    }
});

document.querySelectorAll(".project-slides").forEach((gallery) => {
    const slides = [...gallery.querySelectorAll("figure")];
    const cover = slides[0].querySelector("img");
    let current = 0;

    // Keep the frame steady even when switching between landscape and portrait images.
    gallery.style.setProperty("--frame", cover.getAttribute("width") + " / " + cover.getAttribute("height"));
    gallery.setAttribute("aria-live", "polite");
    slides.forEach((slide, index) => {
        slide.hidden = index !== current;
        const count = document.createElement("span");
        count.textContent = (index + 1) + " / " + slides.length;
        slide.querySelector("figcaption").prepend(count);
    });

    const controls = document.createElement("div");
    controls.className = "slide-controls";
    for (const step of [-1, 1]) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = step === 1 ? "→" : "←";
        button.setAttribute("aria-label", step === 1 ? "下一张截图" : "上一张截图");
        button.addEventListener("click", () => {
            slides[current].hidden = true;
            current = (current + step + slides.length) % slides.length;
            slides[current].hidden = false;
        });
        controls.append(button);
    }
    gallery.append(controls);
});
