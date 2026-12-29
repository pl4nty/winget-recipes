export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'halestudio',
		repo: 'hale',
	},
	urls: [
		'https://github.com/halestudio/hale/releases/download/{github.rawTag}/hale-studio-{version}-en-x64.msi',
	],
});
