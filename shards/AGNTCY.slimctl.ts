export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'agntcy',
		repo: 'slim',
		method: 'api-sort',
		tagRegex: /^slimctl-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/agntcy/slim/releases/download/{github.rawTag}/slimctl-windows-amd64.zip',
		'https://github.com/agntcy/slim/releases/download/{github.rawTag}/slimctl-windows-arm64.zip',
	],
});
