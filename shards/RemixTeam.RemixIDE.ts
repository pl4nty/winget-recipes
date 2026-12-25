export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ethereum',
		repo: 'remix-desktop',
	},
	urls: [
		'https://github.com/ethereum/remix-desktop/releases/download/v{version}/Remix-IDE-Setup-{version}.exe',
		'https://github.com/ethereum/remix-desktop/releases/download/v{version}/Remix-IDE-Setup-{version}.exe',
	],
});
