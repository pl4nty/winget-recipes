export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'orzmakoto',
		repo: 'ClipboardTools',
		method: 'api-list',
		kind: 'all',
	},
	urls: ['https://github.com/orzmakoto/ClipboardTools/releases/download/{github.rawTag}/cbt.zip'],
});
