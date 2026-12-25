export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tashfeenahmed',
		repo: 'freellmapi',
	},
	urls: [
		'https://github.com/tashfeenahmed/freellmapi/releases/download/v{version}/FreeLLMAPI-Setup-{version}.exe',
	],
});
