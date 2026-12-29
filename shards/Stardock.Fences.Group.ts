export default {
	'Stardock.Fences.4': defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: ['https://cdn.stardock.us/downloads/public/software/fences/Fences4_setup_sd.exe'],
		state: {
			source: 'response-header',
			url: 'https://cdn.stardock.us/downloads/public/software/fences/Fences4_setup_sd.exe',
			header: 'last-modified',
		},
		replace: true,
	}),
	'Stardock.Fences.5': defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: ['https://stardock.cachefly.net/software/Fences/Fences5/Fences5_setup.exe'],
		state: {
			source: 'response-header',
			url: 'https://stardock.cachefly.net/software/Fences/Fences5/Fences5_setup.exe',
			header: 'etag',
		},
		replace: true,
		releaseNotes: {
			releaseNotesUrl: 'https://www.stardock.com/products/fences/history',
		},
	}),
};
