export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BitBoxSwiss',
		repo: 'bitbox-wallet-app',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/BitBoxSwiss/bitbox-wallet-app/releases/download/{github.rawTag}/BitBox-{version}-win64-installer.exe',
	],
});
