export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'domcyrus',
		repo: 'rustnet',
	},
	urls: [
		'https://github.com/domcyrus/rustnet/releases/download/v{version}/Rustnet_Windows_32-bit.msi',
		'https://github.com/domcyrus/rustnet/releases/download/v{version}/Rustnet_Windows_64-bit.msi',
	],
});
