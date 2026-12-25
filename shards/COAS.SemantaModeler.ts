export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://semantamodeler.z6.web.core.windows.net/stable/',
		regex: /SemmodSetup-(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://semantamodeler.z6.web.core.windows.net/stable/SemmodSetup-{version}.exe'],
});
