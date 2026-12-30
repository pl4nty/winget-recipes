export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'unslothai',
		repo: 'unsloth',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d)/,
	},
	urls: [
		'https://github.com/unslothai/unsloth/releases/download/v{version}/Unsloth-Desktop-Windows-x64.exe',
		'https://github.com/unslothai/unsloth/releases/download/v{version}/Unsloth-Desktop-Windows-ARM64.exe',
	],
});
