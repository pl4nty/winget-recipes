export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.revopoint3d.com/pages/support-download',
		regex: /RevoMirror-(\d+(?:\.\d+)+)-windows-x86_64\.exe/i,
	},
	urls: ['https://dl.revopoint3d.com/softs/revomirror/RevoMirror-{version}-windows-x86_64.exe'],
});
