export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WalletWasabi',
		repo: 'WalletWasabi',
	},
	urls: [
		'https://github.com/WalletWasabi/WalletWasabi/releases/download/v{version}/Wasabi-{version}.msi',
	],
});
