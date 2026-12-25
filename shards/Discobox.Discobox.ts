export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'discobox-ai',
		repo: 'discobox',
		method: 'api-sort',
	},
	urls: [
		'https://github.com/discobox-ai/discobox/releases/download/{github.rawTag}/discobox-windows-amd64.zip',
		'https://github.com/discobox-ai/discobox/releases/download/{github.rawTag}/discobox-windows-arm64.zip',
	],
});
