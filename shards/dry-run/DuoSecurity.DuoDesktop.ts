export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://duo.com/downloads',
		regex: /DuoDesktop-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://dl.duosecurity.com/DuoDesktop-{version}.msi'],
});
