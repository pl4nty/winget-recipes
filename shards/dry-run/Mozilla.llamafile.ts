export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mozilla-ai',
		repo: 'llamafile',
	},
	urls: ['https://github.com/mozilla-ai/llamafile/releases/download/{version}/llamafile-{version}'],
});
