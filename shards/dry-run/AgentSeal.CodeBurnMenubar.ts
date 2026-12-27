export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'getagentseal',
		repo: 'codeburn',
		method: 'api-list',
		tagRegex: /^windows-v(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/getagentseal/codeburn/releases/download/{github.rawTag}/CodeBurn.Menubar_{version}_x64_en-US.msi',
	],
});
