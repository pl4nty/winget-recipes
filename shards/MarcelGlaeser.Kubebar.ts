export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://kubebar.app/',
		regex: /\/download\/Kubebar-Setup-(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://kubebar.app/download/Kubebar-Setup-{version}.exe'],
});
