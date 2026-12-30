export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YelovSK',
		repo: 'Dameview',
	},
	urls: ['https://github.com/YelovSK/Dameview/releases/download/v{version}/Dameview.exe'],
});
