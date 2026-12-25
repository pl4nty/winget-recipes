export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gmhoward9289-ops',
		repo: 'legbar',
	},
	urls: [
		'https://github.com/gmhoward9289-ops/legbar/releases/download/{github.rawTag}/legbar-{version}-windows-x64.zip',
	],
});
