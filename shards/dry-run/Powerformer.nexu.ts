export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://desktop-releases.nexu.io/stable/win32/x64/latest-win.json',
		path: 'version',
	},
	urls: ['https://desktop-releases.nexu.io/stable/win32/x64/nexu-latest-win-x64.exe'],
});
