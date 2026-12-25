export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RobertasTa',
		repo: 'smart-duplicate-finder',
	},
	urls: [
		'https://github.com/RobertasTa/smart-duplicate-finder/releases/download/{github.rawTag}/SmartDuplicateFinder.exe',
	],
});
