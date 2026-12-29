export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chowdhuryrifat',
		repo: 'SnipCLI',
	},
	urls: [
		'https://github.com/chowdhuryrifat/SnipCLI/releases/download/v{version}/snipcli-v{version}-windows-x86_64.zip',
	],
});
