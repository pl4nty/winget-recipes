export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://services.tmetric.com/download/latest.yml',
	},
});
