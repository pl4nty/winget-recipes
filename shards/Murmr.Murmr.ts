export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'edsmashd',
		repo: 'Murmr-v1.0-Windows',
	},
	urls: [
		'https://github.com/edsmashd/Murmr-v1.0-Windows/releases/download/v{version}/Murmr.v{version}.Windows.exe',
	],
});
