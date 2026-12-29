export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FranciscoJavierCurroAlcalaSoler',
		repo: 'music-zamlr',
	},
	urls: [
		'https://github.com/FranciscoJavierCurroAlcalaSoler/music-zamlr/releases/download/v{version}/music-zamlr_{version}_x64-setup.exe',
	],
});
