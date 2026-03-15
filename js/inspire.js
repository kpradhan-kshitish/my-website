const author = "Pradhan, Kshitish";

fetch(`https://inspirehep.net/api/literature?q=author:${author}&size=50`)
.then(response => response.json())
.then(data => {

let html = "";

for (let paper of data.hits.hits) {

let title = paper.metadata.titles[0].title;
let year = paper.metadata.publication_info?.[0]?.year || "";

html += `<p>${year} – ${title}</p>`;

}


document.getElementById("publist").innerHTML = html;

});