// main.js
import projectData from './data.js';

const list = document.getElementById('project-list');

projectData.forEach(project => {
    const cardHTML = `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="card h-100 shadow-sm">
                <picture>
                    <source srcset="${project.images.webp}" type="image/webp">
                    <img src="${project.images.png}" class="card-img-top" alt="${project.title}">
                </picture>
                <div class="card-body">
                    <span class="badge bg-primary mb-2">${project.tag}</span>
                    <h5 class="card-title">${project.title}</h5>
                    <p class="card-text text-body-secondary">${project.description}</p>
                    <a href="${project.link}" class="btn btn-outline-primary btn-sm">View Details</a>
                </div>
            </div>
        </div>
    `;
    list.innerHTML += cardHTML;
});