export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ScorpioNov2',
		repo: 'md2html',
	},
	urls: ['https://github.com/ScorpioNov2/md2html/releases/download/{github.rawTag}/md2html.zip'],
});
