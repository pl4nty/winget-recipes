export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'charmbracelet',
		repo: 'wishlist',
	},
	urls: [
		'https://github.com/charmbracelet/wishlist/releases/download/{github.rawTag}/wishlist_{version}_Windows_i386.zip',
		'https://github.com/charmbracelet/wishlist/releases/download/{github.rawTag}/wishlist_{version}_Windows_x86_64.zip',
	],
});
