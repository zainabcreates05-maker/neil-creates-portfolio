
document.addEventListener("DOMContentLoaded", async () => {
    const gallery = document.getElementById("work-gallery");

    if (!gallery) return;

    try {
        const response = await fetch("./videos.json");

        if (!response.ok) {
            throw new Error("Could not load videos.json");
        }

        const videos = await response.json();

        const collections = [
            { name: "NAVTARA", match: name => name.includes("navtara") },
            { name: "RAAS BY EKTA", match: name => name.includes("raas by ekta") || name.includes("ras by ekta") },
            { name: "SHALINI PASSI", match: name => name.includes("shalini passi") || name.includes("shalini_passi") },
            { name: "TULSI", match: name => name.includes("tulsi") },
            { name: "NUKKAD SUFI", match: name => name.includes("nukkad sufi") },
            { name: "THE SURYA VEER SHOW", match: name => name.includes("surya veer") },
            { name: "MONSTER", match: name => name.includes("monster") },
            { name: "SELECTED WORK", match: () => true }
        ];

        const groupedVideos = {};

        videos.forEach(file => {
            const filename = file.Name || file.name;

            if (!filename || !file.YouTubeId) return;

            const lowerName = filename.toLowerCase();
            const collection = collections.find(group => group.match(lowerName));
            const groupName = collection ? collection.name : "SELECTED WORK";

            if (!groupedVideos[groupName]) {
                groupedVideos[groupName] = [];
            }

            groupedVideos[groupName].push(file);
        });

        collections.forEach(collection => {
            const items = groupedVideos[collection.name];

            if (!items || items.length === 0) return;

            const section = document.createElement("section");
            section.className = "project-collection";

            const heading = document.createElement("h3");
            heading.className = "collection-heading";
            heading.textContent = collection.name;

            const grid = document.createElement("div");
            grid.className = "collection-grid";

            section.appendChild(heading);
            section.appendChild(grid);
            gallery.appendChild(section);

            items.forEach(file => {
                const card = document.createElement("div");
                card.className = "video-card";

                const player = document.createElement("iframe");
                player.src = "https://www.youtube.com/embed/" + encodeURIComponent(file.YouTubeId);
                player.title = file.Name || "Neil Creates video";
                player.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
                player.allowFullscreen = true;
                player.style.width = "100%";
                player.style.aspectRatio = "16 / 9";
                player.style.border = "0";
                player.loading = "lazy";

                card.appendChild(player);
                grid.appendChild(card);
            });
        });

    } catch (error) {
        console.error("Gallery error:", error);
    }
});
