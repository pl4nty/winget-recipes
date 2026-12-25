export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'librevault',
		repo: 'librevault',
	},
	urls: [
		'https://github.com/librevault/librevault/releases/download/v{version}/librevault_v{version}.exe',
	],
});
