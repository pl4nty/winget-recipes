export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'scarletjess77',
		repo: 'kova',
	},
	urls: [
		'https://github.com/scarletjess77/kova/releases/download/v{version}/Kova_{version}_Windows.exe',
	],
});
