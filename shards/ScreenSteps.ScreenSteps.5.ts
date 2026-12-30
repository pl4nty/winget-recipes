export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://releases.screensteps.app/desktop/latest.json',
		path: 'version',
	},
	urls: ['https://releases.screensteps.app/desktop/{version}/ScreenSteps_{version}_x64_en-US.msi'],
});
