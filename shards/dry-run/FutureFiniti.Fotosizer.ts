export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.fotosizer.com/Versions',
		regex: /:\s*\d+px">v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://downloads.fotosizer.com/fsSetup324.exe'],
});
