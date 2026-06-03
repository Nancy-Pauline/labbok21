fetch("get_images.php")
    .then(response => response.text())
    .then(xmlText => {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, "application/xml");

        const parseError = xmlDoc.getElementsByTagName("parsererror");
        if (parseError.length > 0) {
            showError("Failed to parse XML.");
            return;
        }

        const images = xmlDoc.getElementsByTagName("image");
        const gallery = document.getElementById("gallery");

        if (images.length === 0) {
            showError("No images found in XML.");
            return;
        }

        Array.from(images).forEach((imageNode, index) => {
            // Only read tags that exist in YOUR xml
            const thumbnail  = imageNode.getElementsByTagName("thumbnail")[0].textContent;
            const background = imageNode.getElementsByTagName("background")[0].textContent;

            const img = document.createElement("img");
            img.src = thumbnail;
            img.alt = "Photo " + (index + 1);

            // Hover → change background
            img.addEventListener("mouseover", () => {
                document.body.style.backgroundImage = `url('${background}')`;
            });

            // Click → lock background
            img.addEventListener("click", () => {
                document.querySelectorAll("#gallery img")
                    .forEach(i => i.classList.remove("active"));
                img.classList.add("active");
                document.body.style.backgroundImage = `url('${background}')`;
            });

            gallery.appendChild(img);

            // Set first image as default
            if (index === 0) {
                document.body.style.backgroundImage = `url('${background}')`;
            }
        });
    })
    .catch(error => {
        showError("Could not load. Use http://localhost/... not file:///");
        console.error(error);
    });

function showError(msg) {
    document.getElementById("gallery").innerHTML =
        `<p style="color:red">⚠ ${msg}</p>`;
}
