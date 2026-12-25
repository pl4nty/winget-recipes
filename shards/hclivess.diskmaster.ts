export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hclivess',
		repo: 'diskmaster',
	},
	urls: [
		'https://github.com/hclivess/diskmaster/releases/download/{github.rawTag}/diskmaster-{version}-windows-x64.zip',
	],
});
