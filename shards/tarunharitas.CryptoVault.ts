export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tarunharitas',
		repo: 'crypto-vault',
	},
	urls: [
		'https://github.com/tarunharitas/crypto-vault/releases/download/v{version}/CryptoVault.exe',
	],
});
