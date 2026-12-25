export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'phatMT97',
		repo: 'VKey',
	},
	urls: ['https://github.com/phatMT97/VKey/releases/download/v{version}/VKeyClassic-x64.zip'],
});
