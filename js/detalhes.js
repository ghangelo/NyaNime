window.addEventListener('DOMContentLoaded', () => {
    const bannerContainer = document.getElementById('anime-banner-container');
    const synopsisContainer = document.getElementById('anime-synopsis-container');
    const versionsContainer = document.getElementById('anime-versions-container');

    const detailsDataJSON = localStorage.getItem('animeDetails');

    if (!detailsDataJSON) {
        bannerContainer.innerHTML = `<p class="text-red-400">Não foi possível carregar os detalhes do anime. Por favor, volte à página principal e tente novamente.</p>`;
        return;
    }

    const detailsData = JSON.parse(detailsDataJSON);

    // Adiciona o banner e o título
    const bannerHtml = `
                <img src="${detailsData.imageUrl}" alt="${detailsData.title}" class="w-full max-w-sm mx-auto lg:max-w-full rounded-lg shadow-lg aspect-[2/3] object-cover">
                <h1 class="text-2xl sm:text-3xl font-bold text-white mt-4 text-center lg:text-left">${detailsData.title}</h1>
            `;
    bannerContainer.innerHTML = bannerHtml;

    // **NOVO: Adiciona a sinopse**
    const synopsisHtml = `
                <div>
                    <h2 class="text-2xl font-semibold text-gray-300 mb-2">Sinopse</h2>
                    <p class="text-gray-400 leading-relaxed">${detailsData.synopsis.replace(/\n/g, '<br>')}</p>
                </div>
            `;
    synopsisContainer.innerHTML = synopsisHtml;

    // Cria a lista de versões para download
    let versionsHtml = '<h2 class="text-2xl font-semibold text-gray-300 mb-4">Versões Disponíveis</h2>';
    versionsHtml += '<div class="space-y-3">';

    detailsData.versions.forEach(version => {
        versionsHtml += `
                    <a href="${version.torrentLink}" class="download-link bg-gray-800 p-4 rounded-lg flex items-center justify-between transition-colors duration-200">
                        <span class="text-gray-300 flex-1 pr-4 text-sm sm:text-base">${version.rawTitle}</span>
                        <!-- **NOVO: Exibe o tamanho do ficheiro** -->
                        <span class="text-sm text-gray-400 font-mono mr-4 flex-shrink-0">${version.fileSize}</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                    </a>
                `;
    });

    versionsHtml += '</div>';
    versionsContainer.innerHTML = versionsHtml;
});