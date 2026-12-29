export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://static.aionui.com/releases/latest.yml',
	},
	urls: ['https://static.aionui.com/releases/{version}/AionUi-{version}-win-x64.exe'],
});
