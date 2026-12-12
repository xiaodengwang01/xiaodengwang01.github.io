// The same topic links serve as a sidebar and a compact mobile directory.
const directory = document.querySelector(".review-directory");
const topicLinks = [...directory.querySelectorAll("a")];
const headings = topicLinks.map(link => document.getElementById(link.hash.slice(1)));
const picker = document.createElement("select");
picker.setAttribute("aria-label", "选择面试主题");
topicLinks.forEach((link, index) => {
    picker.add(new Option((index + 1) + " · " + link.textContent, link.hash));
});
picker.addEventListener("change", () => {
    topicLinks[picker.selectedIndex].click();
});
directory.append(picker);

function visibleTopic() {
    let index = 0;
    for (const [i, heading] of headings.entries()) {
        const top = heading.getBoundingClientRect().top;
        if (top >= window.innerHeight) break;
        // A short final topic cannot always scroll to the top. Keep the selected
        // heading active while it is in view, even as an answer changes page height.
        if (top >= 0 && heading.matches(":target")) return i;
        if (top <= 100) index = i;
    }
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    return atEnd ? headings.length - 1 : index;
}

let currentTopic = -1;
function updateTopic() {
    const index = visibleTopic();
    if (index === currentTopic) return;
    topicLinks[currentTopic]?.removeAttribute("aria-current");
    topicLinks[index].setAttribute("aria-current", "location");
    picker.selectedIndex = index;
    currentTopic = index;
}

updateTopic();
window.addEventListener("scroll", updateTopic, { passive: true });
window.addEventListener("resize", updateTopic);
window.addEventListener("hashchange", updateTopic);
document.querySelector(".review-questions").addEventListener("toggle", updateTopic, true);
