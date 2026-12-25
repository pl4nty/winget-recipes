export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DeFiCh',
		repo: 'defichain-app',
	},
	urls: [
		'https://github.com/DeFiCh/defichain-app/releases/download/v{version}/DeFi-Wallet-Setup-{version}.exe',
	],
});
