export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zippoxer',
		repo: 'recall',
	},
	urls: [
		'https://github.com/zippoxer/recall/releases/download/v{version}/recall-windows-x86_64.zip',
	],
});
