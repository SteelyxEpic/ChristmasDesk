const sound = document.getElementById("drawer-sound");

    const drawers = [
        document.getElementById("top-drawer"),
        document.getElementById("left-drawer"),
        document.getElementById("left-drawer2")
    ];

    drawers.forEach(drawer => {
        drawer.addEventListener("mouseenter", () => {
            console.log("Mouse entered drawer");
            sound.currentTime = 0;
            sound.play().catch(() => {});
        });
                drawer.addEventListener("mouseleave", () => {
            sound.pause();
            sound.currentTime = 0;
        });
    });