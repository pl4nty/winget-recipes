export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hclivess',
		repo: 'summoner',
	},
	urls: [
		'https://github.com/hclivess/summoner/releases/download/v{version}/summoner-{version}-windows-x64.zip',
	],
});
