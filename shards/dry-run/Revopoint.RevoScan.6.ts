export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.revopoint3d.com/pages/support-download#UpdateHistory',
		regex: /RevoScan6-(\d+(?:\.\d+)+)-windows-x86_64\.exe/i,
	},
	urls: ['https://dl.revopoint3d.com/softs/revoscan6/RevoScan6-{version}-windows-x86_64.exe'],
});
