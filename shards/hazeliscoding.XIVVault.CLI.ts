export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hazeliscoding',
		repo: 'xiv-vault',
	},
	urls: [
		'https://github.com/hazeliscoding/xiv-vault/releases/download/{github.rawTag}/xiv-vault-cli-win-x64.zip',
	],
});
