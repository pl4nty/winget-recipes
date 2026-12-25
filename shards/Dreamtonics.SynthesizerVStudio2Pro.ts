export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://download.dreamtonics.com/svstudio2/svstudio2-pro-setup-latest.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.dreamtonics.com/svstudio2/svstudio2-pro-setup-latest.exe',
		header: 'etag',
	},
	replace: true,
});
