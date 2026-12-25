export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'satisfactorymodding',
		repo: 'SatisfactoryModManager',
	},
	urls: [
		'https://github.com/satisfactorymodding/SatisfactoryModManager/releases/download/v{version}/SatisfactoryModManager-Setup.exe',
	],
});
