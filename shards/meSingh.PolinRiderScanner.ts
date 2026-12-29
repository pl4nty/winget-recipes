export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'meSingh',
		repo: 'polinrider-scanner',
	},
	urls: [
		'https://github.com/meSingh/polinrider-scanner/releases/download/v{version}/polinrider-v{version}-windows-x86_64.zip',
	],
});
