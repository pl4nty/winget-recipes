export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://files.kotobee.com/reader/releases/releases.json',
		path: 'latest',
	},
	urls: ['https://files.kotobee.com/reader/releases/kotobeereader-{version}-win.exe'],
});
