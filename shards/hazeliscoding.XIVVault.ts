export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hazeliscoding',
		repo: 'xiv-vault',
	},
	urls: [
		'https://github.com/hazeliscoding/xiv-vault/releases/download/v{version}/xiv-vault-setup-win-x64.exe',
	],
});
