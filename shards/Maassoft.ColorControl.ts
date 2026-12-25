export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Maassoft',
		repo: 'ColorControl',
	},
	urls: [
		'https://github.com/Maassoft/ColorControl/releases/download/{github.rawTag}/ColorControl.zip',
	],
});
