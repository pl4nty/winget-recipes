export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'massimopaganigh',
		repo: 'SirCab',
	},
	urls: ['https://github.com/massimopaganigh/SirCab/releases/download/{version}/SirCab.UI_fat.zip'],
});
