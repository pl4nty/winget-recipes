export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.burnaware.com/download.html',
		regex: /downloads\/burnaware_premium_(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://www.burnaware.com/downloads/burnaware_premium_{version}.exe',
		'https://www.burnaware.com/downloads/burnaware_premium_{version}_x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.burnaware.com/whats-new.html',
	},
});
