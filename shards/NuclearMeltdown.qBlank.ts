export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NuclearMeltdown',
		repo: 'qBlank',
	},
	urls: ['https://github.com/NuclearMeltdown/qBlank/releases/download/{github.rawTag}/qBlank.exe'],
});
