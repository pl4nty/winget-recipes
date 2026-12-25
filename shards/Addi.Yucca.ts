export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'addidotlol',
		repo: 'yucca',
	},
	urls: ['https://github.com/addidotlol/yucca/releases/download/{github.rawTag}/yucca.exe'],
});
