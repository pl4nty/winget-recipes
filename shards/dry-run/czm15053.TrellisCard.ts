export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'czm15053',
		repo: 'trellis-card',
	},
	urls: [
		'https://github.com/czm15053/trellis-card/releases/download/v{version}/Trellis-Card_{version}_x64-setup.exe',
	],
});
