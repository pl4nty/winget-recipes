export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kilicberkay',
		repo: 'XAXA-Terminal',
	},
	urls: [
		'https://github.com/kilicberkay/XAXA-Terminal/releases/download/v{version}/XAXA.Terminal_{version}_x64-setup.exe',
	],
});
