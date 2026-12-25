export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mi0bot',
		repo: 'OpenHPSDR-Thetis',
	},
	urls: [
		'https://github.com/mi0bot/OpenHPSDR-Thetis/releases/download/v{version}/Thetis-v{version}x64-HL2.msi',
	],
});
