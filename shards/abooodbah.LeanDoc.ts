export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'abooodbah',
		repo: 'leandoc',
	},
	urls: [
		'https://github.com/abooodbah/leandoc/releases/download/{github.rawTag}/LeanDoc-v{version}-windows-x64.zip',
	],
});
