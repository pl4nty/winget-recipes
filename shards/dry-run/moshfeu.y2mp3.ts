export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'moshfeu',
		repo: 'y2mp3',
	},
	urls: ['https://github.com/moshfeu/y2mp3/releases/download/v{version}/y2mp3-Setup-{version}.exe'],
});
