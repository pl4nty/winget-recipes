export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'whiparc',
		repo: 'whiparc',
		method: 'api-sort',
		tagRegex: /^cli-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/whiparc/whiparc/releases/download/{github.rawTag}/whiparc-setup-windows-amd64.exe',
	],
});
