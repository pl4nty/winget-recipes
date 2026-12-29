export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://release.flowprompter.app/flowprompter/latest.yml',
	},
});
