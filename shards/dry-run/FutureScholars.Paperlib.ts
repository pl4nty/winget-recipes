export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://distribution.paperlib.app/electron-win/latest.yml',
	},
});
