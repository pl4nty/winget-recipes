export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://git.sr.ht/~thestr4ng3r/chiaki/refs/rss.xml',
		regex: /<title>v(?<version>\d+(?:\.\d+)+)<\/title>/i,
	},
	urls: [
		'https://git.sr.ht/~thestr4ng3r/chiaki/refs/download/v{version}/Chiaki-v{version}-Windows-x86_64.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://git.sr.ht/~thestr4ng3r/chiaki/refs/v{version}',
	},
});
