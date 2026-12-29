export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://storage.googleapis.com/desktop-releases-production-ff/desktop/releases/latest.yml',
	},
});
