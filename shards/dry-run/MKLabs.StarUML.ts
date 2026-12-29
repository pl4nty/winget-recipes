export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://staruml.io/download/',
		regex: /(?<path>releases-v\d+\/StarUML-Setup-(?<version>\d+(?:\.\d+)+)\.exe)/i,
	},
	urls: ['https://files.staruml.io/{captures.path}'],
});
