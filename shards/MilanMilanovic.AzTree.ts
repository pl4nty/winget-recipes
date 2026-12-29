export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'milanm',
		repo: 'aztree',
	},
	urls: [
		'https://github.com/milanm/aztree/releases/download/v{version}/aztree-win-x64.exe',
	],
});
