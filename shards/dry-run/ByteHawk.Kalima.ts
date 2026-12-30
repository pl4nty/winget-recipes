export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://meetkalima.com/api/desktop/download?platform=win32-x64'],
		regex: /Kalima-(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://updates.meetkalima.com/desktop-updates/releases/{version}/win32-x64/Kalima-{version}-Setup.exe',
	],
});
