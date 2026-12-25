export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tormak9970',
		repo: 'Steam-Art-Manager',
	},
	urls: [
		'https://github.com/Tormak9970/Steam-Art-Manager/releases/download/v{version}/steam-art-manager.msi',
	],
});
