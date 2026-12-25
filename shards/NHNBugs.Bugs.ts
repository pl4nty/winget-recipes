export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://dl.bugsm.co.kr/BugsPlayer4/BugsSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://dl.bugsm.co.kr/BugsPlayer4/BugsSetup.exe',
		header: 'etag',
	},
	replace: true,
});
