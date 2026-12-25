export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TalviFox',
		repo: 'WireFox',
	},
	urls: ['https://github.com/TalviFox/WireFox/releases/download/{github.rawTag}/WireFox.exe'],
});
