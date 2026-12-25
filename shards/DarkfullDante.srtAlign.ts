export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fcusson',
		repo: 'srt-align',
		method: 'api-list',
		tagRegex: /^v/,
	},
	urls: ['https://github.com/fcusson/srt-align/releases/download/{github.rawTag}/srt-align.exe'],
});
