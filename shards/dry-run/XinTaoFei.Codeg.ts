export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'spacering-net',
		repo: 'codeg',
	},
	urls: [
		'https://github.com/spacering-net/codeg/releases/download/v{version}/codeg_{version}_x64-setup.exe',
		'https://github.com/spacering-net/codeg/releases/download/v{version}/codeg_{version}_arm64-setup.exe',
	],
});
