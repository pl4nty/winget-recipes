export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Saki-tw',
		repo: 'Vi-SakiWin64',
	},
	urls: ['https://github.com/Saki-tw/Vi-SakiWin64/releases/download/v{version}/vi.exe'],
});
