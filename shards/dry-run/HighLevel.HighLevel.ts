export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://storage.googleapis.com/revex-desktop-app-production/latest.yml',
	},
});
