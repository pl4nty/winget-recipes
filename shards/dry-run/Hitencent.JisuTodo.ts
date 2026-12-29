export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pc.jisutodo.com/',
		regex: /dl\.jisutodo\.com\/jisutodo_setup_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://dl.jisutodo.com/jisutodo_setup_{version}.exe'],
});
