export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://updates.scalebrowser.net/desktop/latest/latest.yml',
	},
});
