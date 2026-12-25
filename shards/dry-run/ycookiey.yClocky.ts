export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ycookiey',
		repo: 'yClocky',
	},
	urls: ['https://github.com/ycookiey/yClocky/releases/download/v{version}/yClocky.exe'],
});
