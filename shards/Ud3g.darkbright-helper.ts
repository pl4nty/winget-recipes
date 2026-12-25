export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ud3g',
		repo: 'darkbright-helper',
	},
	urls: [
		'https://github.com/Ud3g/darkbright-helper/releases/download/{version}/darkbright-helper-{version}-windows-x64.zip',
	],
});
