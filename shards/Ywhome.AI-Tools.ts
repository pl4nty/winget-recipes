export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qingchuang12',
		repo: 'ai-tools-releases',
	},
	urls: [
		'https://github.com/qingchuang12/ai-tools-releases/releases/download/{version}/AI-Tools-Setup-{version}.exe',
	],
});
