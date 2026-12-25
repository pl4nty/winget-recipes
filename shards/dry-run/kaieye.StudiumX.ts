export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kaieye',
		repo: 'StudiumX',
	},
	urls: [
		'https://github.com/kaieye/StudiumX/releases/download/v{version}/StudiumX-{version}-win-x64.exe',
	],
});
