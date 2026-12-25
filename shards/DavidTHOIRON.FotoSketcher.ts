export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.fotosketcher.com/download-fotosketcher/',
		regex: /FotoSketcher_(\d+(?:\.\d+)+)_setup_64bit\.exe/i,
	},
	urls: ['https://www.fotosketcher.com/FotoSketcher_{version}_setup_64bit.exe'],
});
