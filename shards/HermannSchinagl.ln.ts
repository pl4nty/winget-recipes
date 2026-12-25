export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://schinagl.priv.at/nt/ln/ln.html',
		regex: /Version (\d+\.\d+\.\d+\.\d+)/i,
	},
	urls: [
		'https://schinagl.priv.at/nt/ln/save/{version|.|}/64/ln.exe',
		'https://schinagl.priv.at/nt/ln/save/{version|.|}/32/ln.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://schinagl.priv.at/nt/ln/ln.html#history',
	},
});
