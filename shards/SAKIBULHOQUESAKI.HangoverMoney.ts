export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'saki-saki09',
		repo: 'HangoverMoney',
	},
	urls: [
		{
			url: 'https://github.com/saki-saki09/HangoverMoney/releases/download/v{version}/HangoverMoney_Setup_v{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
