export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Dadon-11',
		repo: 'SwiftWin-Studio',
	},
	urls: [
		'https://github.com/Dadon-11/SwiftWin-Studio/releases/download/v{version}/SwiftWin_{version}_x64-setup.exe',
	],
});
