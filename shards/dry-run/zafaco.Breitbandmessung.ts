export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://download.breitbandmessung.de/bbm/latest.yml',
	},
});
