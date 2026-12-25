export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'martinchrzan',
		repo: 'ColorPicker',
	},
	urls: ['https://github.com/martinchrzan/ColorPicker/releases/download/{github.rawTag}/Setup.msi'],
});
