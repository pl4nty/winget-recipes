export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AmrZriek',
		repo: 'EarGuard',
	},
	urls: [
		'https://github.com/AmrZriek/EarGuard/releases/download/v{version}/EarGuard.exe',
	],
});
