export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'leg0',
		repo: 'greymd',
		tagRegex: /^release_v/,
	},
	urls: ['https://github.com/leg0/greymd/releases/download/{github.rawTag}/greymd-windows-x64.zip'],
});
