export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.tweaking4all.com/network-internet/miniwol2/',
		regex: /downloads\/network\/miniWOL-v(?<version>\d+(?:\.\d+)+)-win32setup\.exe/i,
	},
	urls: ['https://www.tweaking4all.com/downloads/network/miniWOL-v{version}-win32setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.tweaking4all.com/network-internet/miniwol2/',
	},
});
