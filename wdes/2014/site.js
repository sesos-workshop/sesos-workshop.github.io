document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-current-date]").forEach(function (element) {
        var date = new Date();
        var day = date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
        var time = date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
        element.textContent = day + ", " + time.toLowerCase();
    });

    document.querySelectorAll("nav li > a").forEach(function (link) {
        var submenu = link.nextElementSibling;
        if (!submenu || submenu.tagName !== "UL") return;
        link.classList.add("expandable");
        link.setAttribute("aria-expanded", "true");
        link.addEventListener("click", function (event) {
            event.preventDefault();
            submenu.hidden = !submenu.hidden;
            link.classList.toggle("expanded", !submenu.hidden);
            link.setAttribute("aria-expanded", String(!submenu.hidden));
        });
    });
});
