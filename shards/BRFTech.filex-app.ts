export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BRF-Tech',
		repo: 'filex',
	},
	urls: [
		'https://github.com/BRF-Tech/filex/releases/download/v{version}/filex-desktop-x64.exe',
		'https://github.com/BRF-Tech/filex/releases/download/v{version}/filex-desktop-arm64.exe',
	],
});
