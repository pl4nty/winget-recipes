export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'takayukiyukii-commits',
		repo: 'kuzira',
	},
	urls: [
		'https://github.com/takayukiyukii-commits/kuzira/releases/download/v{version}/KUZIRA-Setup-{version}.exe',
	],
});
