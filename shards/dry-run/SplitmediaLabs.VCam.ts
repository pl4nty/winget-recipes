export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://installers.vcam.ai/latest.yml',
	},
});
