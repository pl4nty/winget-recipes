export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kando-menu',
		repo: 'kando',
	},
	urls: [
		'https://github.com/kando-menu/kando/releases/download/{github.rawTag}/Kando-{version}.Setup-x64.exe',
		'https://github.com/kando-menu/kando/releases/download/{github.rawTag}/Kando-{version}.Setup-arm64.exe',
	],
});
