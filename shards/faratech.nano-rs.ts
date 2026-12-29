export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'faratech',
		repo: 'nano-rs',
	},
	urls: [
		'https://github.com/faratech/nano-rs/releases/download/v{version}/nano-amd64.exe',
		'https://github.com/faratech/nano-rs/releases/download/v{version}/nano-arm64.exe',
	],
});
