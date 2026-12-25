export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ningbainb',
		repo: 'deepseek-harness-desktop',
		tagRegex: /^desktop-v/,
	},
	urls: [
		'https://github.com/ningbainb/deepseek-harness-desktop/releases/download/{github.rawTag}/DeepSeek-Harness-Desktop-Setup-{version}-x64.exe',
	],
});
