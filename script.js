
document.addEventListener("DOMContentLoaded", async () => {
    const gallery = document.getElementById("work-gallery");

    if (!gallery) {
        console.error("Gallery not found");
        return;
    }

    try {
        const response = await fetch("./videos.json");

        if (!response.ok) {
            throw new Error("Could not load videos.json");
        }

        let videos = await response.json();

        if (!Array.isArray(videos)) {
            videos = [videos];
        }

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

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const video = entry.target;

                    if (video.dataset.src) {
                        video.src = video.dataset.src;
                        video.load();
                        delete video.dataset.src;
                    }

                    observer.unobserve(video);
                }
            });
        }, { rootMargin: "300px" });

        const groupedVideos = {};

        videos.forEach(file => {
            const filename = file.Name || file.name;
            if (
    filename === "Shalini passi 02_2.mp4" ||
    filename === "NAVTARA FINAL 3.mp4"
) return;

            if (!filename || !/\.(mp4|webm|ogg)$/i.test(filename)) return;

            const lowerName = filename.toLowerCase();
            const collection = collections.find(group => group.match(lowerName));
            const groupName = collection ? collection.name : "SELECTED WORK";

            if (!groupedVideos[groupName]) {
                groupedVideos[groupName] = [];
            }

            groupedVideos[groupName].push(filename);
        });

        collections.forEach(collection => {
            const filenames = groupedVideos[collection.name];

            if (!filenames || filenames.length === 0) return;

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

            filenames.forEach(filename => {
                const card = document.createElement("div");
                card.className = "video-card";

                const video = document.createElement("video");
                video.dataset.src = "./assets/videos/" + encodeURIComponent(filename);
                video.controls = true;
                video.preload = "none";
                video.playsInline = true;

                card.appendChild(video);
                grid.appendChild(card);

              video.addEventListener("loadedmetadata", () => {
    card.classList.add(
        video.videoHeight > video.videoWidth ? "portrait" : "landscape"
    );
});

                observer.observe(video);
            });
        });

    } catch (error) {
        console.error("Gallery error:", error);
    }
});
