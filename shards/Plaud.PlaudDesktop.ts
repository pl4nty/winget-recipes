export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://client-download.plaud.ai/desktop/v1/latest.yml',
	},
});
