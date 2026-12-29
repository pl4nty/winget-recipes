export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'esengine',
		repo: 'DeepSeek-Reasonix',
		method: 'api-list',
		tagRegex: /^desktop-v(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/esengine/DeepSeek-Reasonix/releases/download/{github.rawTag}/Reasonix-windows-amd64-installer.exe',
	],
});
