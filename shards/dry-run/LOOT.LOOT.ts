export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'loot',
		repo: 'loot',
	},
	urls: ['https://github.com/loot/loot/releases/download/{version}/loot_{version}-win64.exe'],
});
