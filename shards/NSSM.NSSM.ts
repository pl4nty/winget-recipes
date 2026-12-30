export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://nssm.cc/download',
		regex: /\/ci\/nssm-(\d[\w.-]+)\.zip/i,
	},
	urls: ['https://nssm.cc/ci/nssm-{version}.zip'],
});
