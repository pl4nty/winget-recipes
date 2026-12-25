export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ovis',
		repo: 'VoxArchive',
	},
	urls: [
		'https://github.com/Ovis/VoxArchive/releases/download/{github.rawTag}/VoxArchive-setup-{version}-sc.exe',
	],
});
