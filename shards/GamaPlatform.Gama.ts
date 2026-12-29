export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gama-platform',
		repo: 'gama',
	},
	urls: [
		'https://github.com/gama-platform/gama/releases/download/{version}/GAMA_{version}_Windows_with_JDK.exe',
	],
});
