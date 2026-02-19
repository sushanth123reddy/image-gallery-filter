const buttons = document.querySelectorAll(".filter-buttons button");
const cards = document.querySelectorAll(".card");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        // Active button highlight
        buttons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filterValue = button.getAttribute("data-filter");

        cards.forEach(card => {
            const category = card.getAttribute("data-category");

            if (filterValue === "all" || filterValue === category) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }
        });

    });
});
