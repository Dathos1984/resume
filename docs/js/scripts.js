/*!
* Start Bootstrap - Resume v7.0.6 (https://startbootstrap.com/theme/resume)
* Copyright 2013-2026 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/data-bi-cv/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Admin controls (profile switcher + PDF download) are only visible
    // when the page URL contains ?preview=1
    const isAdminPreview = new URLSearchParams(window.location.search).has('preview');
    document.querySelectorAll('.admin-only').forEach(el => {
        el.style.display = isAdminPreview ? '' : 'none';
    });

    // Activate Bootstrap scrollspy on the main nav element
    const sideNav = document.body.querySelector('#sideNav');
    if (sideNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#sideNav',
            rootMargin: '0px 0px -40%',
        });
    };

    const filterContainer = document.querySelector('#filters');
    const skillItems = document.querySelectorAll('#skills-grid .grid-item');

    if (filterContainer && skillItems.length > 0) {
        filterContainer.addEventListener('click', function(e) {
            // Make sure a button was clicked
            if (e.target.tagName !== 'BUTTON') { return; }

            // Update the active button
            const currentActiveButton = filterContainer.querySelector('.active');
            if (currentActiveButton) {
                currentActiveButton.classList.remove('active', 'btn-primary');
                currentActiveButton.classList.add('btn-outline-primary');
            }
            const newActiveButton = e.target;
            newActiveButton.classList.add('active', 'btn-primary');
            newActiveButton.classList.remove('btn-outline-primary');

            // Filtering logic
            const filterValue = newActiveButton.getAttribute('data-filter');

            skillItems.forEach(item => {
                // If the filter is "*" (All) or the item's class list contains the filter class
                if (filterValue === '*' || item.classList.contains(filterValue.substring(1))) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    }

    // GitHub Projects: load public repos live from the GitHub API so the
    // section always reflects the latest created/updated repositories
    const projectsContainer = document.querySelector('#github-projects');
    if (projectsContainer) {
        const GITHUB_USER = 'Dathos1984';
        const GITHUB_API_URL = 'https://api.github.com/users/' + GITHUB_USER + '/repos?sort=pushed&per_page=12';

        fetch(GITHUB_API_URL)
            .then(response => {
                if (!response.ok) { throw new Error('GitHub API responded with status ' + response.status); }
                return response.json();
            })
            .then(repos => {
                // Keep only public, non-fork repositories
                const ownRepos = repos.filter(repo => !repo.fork);

                if (ownRepos.length === 0) {
                    projectsContainer.innerHTML = '<div class="col-12 text-center"><p class="mb-0">No public repositories found.</p></div>';
                    return;
                }

                projectsContainer.innerHTML = ownRepos.map(repo => {
                    const description = repo.description
                        ? escapeHtml(repo.description)
                        : 'No description provided.';
                    const language = repo.language
                        ? '<span class="repo-language"><span class="repo-language-dot" style="background-color:' + languageColor(repo.language) + '"></span>' + escapeHtml(repo.language) + '</span>'
                        : '';
                    const updated = repo.pushed_at
                        ? new Date(repo.pushed_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
                        : '';
                    return '' +
                        '<div class="col-md-6 mb-3">' +
                            '<div class="repo-card h-100">' +
                                '<div class="repo-card-header">' +
                                    '<i class="fab fa-github repo-icon"></i>' +
                                    '<a class="repo-name" href="' + repo.html_url + '" target="_blank" rel="noopener">' + escapeHtml(repo.name) + '</a>' +
                                '</div>' +
                                '<p class="repo-description mb-2">' + description + '</p>' +
                                '<div class="repo-meta">' +
                                    language +
                                    '<span class="repo-stat"><i class="fas fa-star"></i> ' + repo.stargazers_count + '</span>' +
                                    '<span class="repo-stat"><i class="fas fa-code-branch"></i> ' + repo.forks_count + '</span>' +
                                    '<span class="repo-updated">Updated ' + updated + '</span>' +
                                '</div>' +
                            '</div>' +
                        '</div>';
                }).join('');
            })
            .catch(() => {
                projectsContainer.innerHTML = '<div class="col-12 text-center"><p class="mb-0">Unable to load repositories right now. Visit ' +
                    '<a href="https://github.com/Dathos1984?tab=repositories" target="_blank" rel="noopener">github.com/Dathos1984</a> directly.</p></div>';
            });
    }

    // Minimal HTML escaping for repo fields rendered into the page
    function escapeHtml(text) {
        return String(text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // Small color map for common languages (falls back to a neutral gray)
    function languageColor(language) {
        const colors = {
            'JavaScript': '#f1e05a',
            'TypeScript': '#3178c6',
            'Python': '#3572A5',
            'SQL': '#e38c00',
            'PLpgSQL': '#336790',
            'TSQL': '#e38c00',
            'HTML': '#e34c26',
            'CSS': '#563d7c',
            'SCSS': '#c6538c',
            'Pug': '#a86454',
            'Shell': '#89e051',
            'PowerShell': '#012456',
            'Java': '#b07219',
            'C#': '#178600',
            'Go': '#00ADD8',
            'Rust': '#dea584',
            'Dockerfile': '#384d54',
            'TeX': '#3D6117',
            'Jupyter Notebook': '#DA5B0B'
        };
        return colors[language] || '#8b949e';
    }

});

