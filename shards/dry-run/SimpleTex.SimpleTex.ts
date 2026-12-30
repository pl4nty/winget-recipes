export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://update.simpletex.net/publish/electron/win32/latest.yml',
	},
});
