export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://x.febooti.com/downloads/files/ftweak-hex.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://x.febooti.com/downloads/files/ftweak-hex-x64.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://x.febooti.com/downloads/files/ftweak-hex.msi',
		header: 'last-modified',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.febooti.com/products/filetweak/members/hex-editor/history/',
	},
});
