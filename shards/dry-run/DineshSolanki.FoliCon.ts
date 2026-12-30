export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DineshSolanki',
		repo: 'FoliCon',
		tagRegex: /^V/,
	},
	urls: [
		'https://github.com/DineshSolanki/FoliCon/releases/download/{github.rawTag}/FoliCon-v{version}-x64.zip',
	],
});
