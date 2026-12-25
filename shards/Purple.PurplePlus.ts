export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://purpleplusinstaller.blob.core.windows.net/releases/latest.yml',
	},
});
