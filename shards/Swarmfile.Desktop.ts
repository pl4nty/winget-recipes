export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://swarmfile.com/changelog/rss.xml',
		regex: /,\s*plus\s*the\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://releases.swarmfile.com/v{version}/Swarmfile-{version}-amd64.exe',
		'https://releases.swarmfile.com/v{version}/Swarmfile-{version}-arm64.exe',
	],
});
