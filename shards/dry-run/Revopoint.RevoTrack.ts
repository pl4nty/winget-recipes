export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.revopoint3d.com/pages/support-download',
		regex: /RevoTrack-(\d+(?:\.\d+)+)-windows-x86_64\.exe/i,
	},
	urls: ['https://dl.revopoint3d.com/softs/revotrack/RevoTrack-{version}-windows-x86_64.exe'],
});
