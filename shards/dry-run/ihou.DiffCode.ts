export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ihou',
		repo: 'DiffCode',
	},
	urls: [
		'https://github.com/ihou/DiffCode/releases/download/v{version}/DiffCode-Setup-x64.exe',
	],
});
