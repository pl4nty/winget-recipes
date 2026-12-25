export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EthanYoQ',
		repo: 'Pagekin',
	},
	urls: [
		'https://github.com/EthanYoQ/Pagekin/releases/download/v{version}/ai-novel-writer-setup-{version}.exe',
	],
});
