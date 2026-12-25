export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tichau',
		repo: 'FileConverter',
	},
	urls: [
		'https://github.com/Tichau/FileConverter/releases/download/{github.rawTag}/FileConverter-{version}-x64-setup.msi',
	],
});
