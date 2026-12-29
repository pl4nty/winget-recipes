export default {
	'Stardock.Start11.v1': defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: ['https://cdn.stardock.us/downloads/public/software/start/Start11_setup_sd.exe'],
		state: {
			source: 'response-header',
			url: 'https://cdn.stardock.us/downloads/public/software/start/Start11_setup_sd.exe',
			header: 'last-modified',
		},
		releaseNotes: {
			releaseNotesUrl: 'https://www.stardock.com/products/start11/history',
		},
		replace: true,
	}),
	'Stardock.Start11.v2': defineShard({
		strategy: 'static',
		version: {
			source: 'file',
		},
		urls: ['https://stardock.cachefly.net/software/Start11/v2/Start11v2_Setup.exe'],
		state: {
			source: 'response-header',
			url: 'https://stardock.cachefly.net/software/Start11/v2/Start11v2_Setup.exe',
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: 'https://www.stardock.com/products/start11/history',
		},
	}),
};
