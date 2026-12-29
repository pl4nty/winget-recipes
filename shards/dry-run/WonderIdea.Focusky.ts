export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://focusky.com/update/update-info-win.html',
		regex: /\s*<p>version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://static.focusky.com/software/focusky_v{version}_win32_setup.exe',
		'https://static.focusky.com/software/focusky_v{version}_win64_setup.exe',
	],
});
