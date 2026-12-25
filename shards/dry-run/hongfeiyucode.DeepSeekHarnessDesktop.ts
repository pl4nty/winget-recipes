export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hongfeiyucode',
		repo: 'deepseek-harness-desktop',
		tagRegex: /^desktop-v/,
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/hongfeiyucode/deepseek-harness-desktop/releases/download/{github.rawTag}/DeepSeek.Harness.Desktop.Setup.{version}.exe',
	],
});
