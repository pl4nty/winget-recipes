export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bitwarden',
		repo: 'clients',
		method: 'api-list',
		tagRegex: /^cli-v/,
		perPage: 50,
	},
	urls: [
		'https://github.com/bitwarden/clients/releases/download/{github.rawTag}/bw-bit-windows-{version}.zip',
	],
});
