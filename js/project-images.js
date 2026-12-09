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
