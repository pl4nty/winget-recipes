export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fcusson',
		repo: 'wol',
	},
	urls: ['https://github.com/fcusson/wol/releases/download/{github.rawTag}/wol_setup.exe'],
});
