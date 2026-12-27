export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cline',
		repo: 'cline',
		method: 'api-list',
		tagRegex: /^desktop-v(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/cline/cline/releases/download/{github.rawTag}/Cline_{version}_x64-setup.exe',
	],
});
