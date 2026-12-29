export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://update.readcube.com/desktop/updates/latest.yml',
	},
});
