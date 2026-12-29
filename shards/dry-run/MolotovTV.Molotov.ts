export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://desktop-app.molotov.tv/stable/win32/x64/manifest.json',
		path: 'version',
	},
	urls: ['https://desktop-app.molotov.tv/stable/win32/x64/Molotov-{version}%20Setup.exe'],
});
