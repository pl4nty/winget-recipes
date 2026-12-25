export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lightgbm-org',
		repo: 'LightGBM',
	},
	urls: ['https://github.com/lightgbm-org/LightGBM/releases/download/v{version}/lightgbm.exe'],
});
