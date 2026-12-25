export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'edenian-prince',
		repo: 'rust-secrets',
	},
	urls: [
		'https://github.com/edenian-prince/rust-secrets/releases/download/v{version}/git-find-windows-x86_64.exe',
	],
});
