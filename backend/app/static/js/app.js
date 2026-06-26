let uploadedFileName = "";

/* ---------- Upload PDF ---------- */

async function uploadPDF() {

    const fileInput = document.getElementById("pdfFile");

    if (!fileInput || fileInput.files.length === 0) {
        alert("Please select a PDF file.");
        return;
    }

    const file = fileInput.files[0];

    const formData = new FormData();

    formData.append("file", file);

    const uploadMessage = document.getElementById("uploadMessage");

    uploadMessage.style.color = "#2563eb";
    uploadMessage.innerHTML = "Uploading and processing document...";

    try {

        const response = await fetch("/upload", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        uploadedFileName = data.filename;

        await fetch(
            `/ingest?filename=${uploadedFileName}`,
            {
                method: "POST"
            }
        );

        localStorage.setItem(
            "documentName",
            uploadedFileName
        );

        uploadMessage.style.color = "green";
        uploadMessage.innerHTML =
            "✓ Document processed successfully.";

        setTimeout(() => {

            window.location.href = "/search-page";

        }, 1000);

    }
    catch (error) {

        uploadMessage.style.color = "red";
        uploadMessage.innerHTML =
            "Upload failed.";

        console.error(error);

    }

}


/* ---------- Search ---------- */

async function searchDocument() {

    const query =
        document.getElementById("query").value.trim();

    if (!query) {

        alert("Please enter a question.");

        return;
    }

    const resultsDiv =
        document.getElementById("results");

    resultsDiv.innerHTML = `
    <div class="text-center py-5">
    
    <div class="spinner-border text-primary"
    role="status"></div>
    
    <p class="mt-3">
    
    Searching your document...
    
    </p>
    
    </div>
    
    `;

    try {

        const response = await fetch(
            `/search?query=${encodeURIComponent(query)}`
        );

        const data = await response.json();

        resultsDiv.innerHTML = "";

        const questionCard =
            document.createElement("div");

        questionCard.className = "question-card";

        questionCard.innerHTML = `
            <h5>
            ❓ Question
            </h5>
            <p style="margin-top:10px;">
                ${query}
            </p>
        `;

        resultsDiv.appendChild(questionCard);

        if (
            data.documents &&
            data.documents.length > 0
        ) {

            const resultCard =
                document.createElement("div");

            resultCard.className = "result-card";

            resultCard.innerHTML = `
                <h5>
                📖 Most Relevant Context
                </h5>

                <p style="margin-top:15px;">
                ${
                    data.documents[0][0]
                    .replace(/\n/g, " ")
                }
                </p>
            `;

            resultsDiv.appendChild(resultCard);

        }
        else {

            resultsDiv.innerHTML += `
                <div class="result-card">

                    No relevant context found.

                </div>
            `;

        }

    }
    catch (error) {

        console.error(error);

    }

}


/* ---------- Load Document Name ---------- */

window.onload = function () {

    const docName =
        localStorage.getItem("documentName");

    const element =
        document.getElementById("documentName");

    if (docName && element) {

        element.innerHTML = docName;

    }

};