export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.proxifier.com/',
		regex: /\/">Version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.proxifier.com/download/ProxifierSetup.exe'],
});
