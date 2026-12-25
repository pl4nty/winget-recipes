export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Toinane',
		repo: 'colorpicker',
	},
	urls: [
		'https://github.com/Toinane/colorpicker/releases/download/{github.rawTag}/Colorpicker.Setup.{version}.exe',
	],
});
