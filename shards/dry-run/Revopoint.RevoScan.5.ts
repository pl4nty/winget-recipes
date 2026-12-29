export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.revopoint3d.com/pages/support-download#UpdateHistory',
		regex: /revoscan5\/RevoScan5-(\d+(?:\.\d+)+)-windows-x86_64\.exe/i,
	},
	urls: ['https://dl.revopoint3d.com/softs/revoscan5/RevoScan5-{version}-windows-x86_64.exe'],
});
