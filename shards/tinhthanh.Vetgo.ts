export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tinhthanh',
		repo: 'shipyard',
	},
	urls: [
		'https://github.com/tinhthanh/shipyard/releases/download/v{version}/Vetgo-windows-x64-setup.exe',
	],
});
