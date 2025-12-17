const url = 'https://youtube-v31.p.rapidapi.com/search?channelId=UCWCw-l0CjTsmvGTKpEa4BgA&part=snippet%2Cid&order=date&maxResults=7';

const content = null || document.getElementById('content');

const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '08f521f513mshe8a79567a567f03p136735jsn27c342520b98',
		'x-rapidapi-host': 'youtube-v31.p.rapidapi.com'
	}
};

async function fetchData(url){
    const response = await fetch(url,options);
    const data = await response.json();
    return data;
}

(async () => {
    try {
        const videos = await fetchData(url);
        let view = `
        ${videos.items.map(video => `
            <div class="group relative">
             <div
            class="w-full bg-gray-200 aspect-w-1 aspect-h-1 rounded-md overflow-hidden group-hover:opacity-75 lg:aspect-none">
            <img src="${video.snippet.thumbnails.high.url}" alt="${video.snippet.description}" class="w-full">
          </div>
          <div class="mt-4 flex justify-between">
            <h3 class="text-sm text-gray-700">
              <span aria-hidden="true" class="absolute inset-0"></span>
        ${video.snippet.title}
              
            </h3>
          </div>
        </div>
            `).slice(0,6).join('')}
        
        `;
            content.innerHTML = view;
    } catch(error){
        console.log(error);
        
    }
})();
