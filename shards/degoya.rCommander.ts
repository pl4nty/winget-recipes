export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'degoya',
		repo: 'rCommander',
	},
	urls: [
		'https://github.com/degoya/rCommander/releases/download/v{version}/rcommander-{version}-windows-x64.zip',
	],
});
