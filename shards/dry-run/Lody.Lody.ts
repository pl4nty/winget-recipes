export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://updates.lody.ai/production/latest.yml',
	},
});
