export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://update.coscreen.org/stable.yml',
	},
});
