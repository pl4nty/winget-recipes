export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://fragstats.org/index.php/downloads',
		regex: /frg(\d+(?:\.\d+)+)\[x64\]-setup\.zip/i,
	},
	urls: ['https://fragstats.org/download/frg{version}[x64]-setup.zip'],
});
