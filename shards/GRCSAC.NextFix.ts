export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GRCSAC',
		repo: 'nextfix',
	},
	urls: [
		'https://github.com/GRCSAC/nextfix/releases/download/v{version}/NextFix-Setup-{version}.exe',
	],
});
