export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ais7896-hue',
		repo: 'KyteShelf',
	},
	urls: [
		'https://github.com/ais7896-hue/KyteShelf/releases/download/v{version}/KyteShelf_Setup_v{version}.exe',
	],
});
