export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AAAAAnson',
		repo: 'karuzip',
	},
	urls: [
		'https://github.com/AAAAAnson/karuzip/releases/download/{github.rawTag}/Karuzip_{version}_x64-setup.exe',
	],
});
