export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bufbuild',
		repo: 'buf',
	},
	urls: [
		'https://github.com/bufbuild/buf/releases/download/{github.rawTag}/buf-Windows-x86_64.zip',
		'https://github.com/bufbuild/buf/releases/download/{github.rawTag}/buf-Windows-arm64.zip',
	],
});
