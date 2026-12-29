export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'QwenLM',
		repo: 'qwen-code',
		method: 'api-sort',
		tagRegex: /^desktop-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/QwenLM/qwen-code/releases/download/{github.rawTag}/Qwen-Code-Desktop_{version}_x64-setup.exe',
	],
});
