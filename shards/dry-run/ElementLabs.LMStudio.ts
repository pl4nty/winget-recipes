export default defineShard({
	strategy: 'redirect-match',
	version: '{version|-|+}',
	redirectMatch: {
		url: [
			'https://lmstudio.ai/download/latest/win32/x64',
			'https://lmstudio.ai/download/latest/win32/arm64',
		],
		regex: /(\d+(?:\.\d+)+-\d+)/i,
		method: 'get',
	},
});
