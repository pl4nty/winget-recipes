export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bflattened',
		repo: 'bflat',
	},
	urls: [
		'https://github.com/bflattened/bflat/releases/download/{github.rawTag}/bflat-{version}-windows-x64.zip',
		'https://github.com/bflattened/bflat/releases/download/{github.rawTag}/bflat-{version}-windows-arm64.zip',
	],
});
