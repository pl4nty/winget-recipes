export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://codespace.app/updates/latest.yml',
	},
});
