export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tda45',
		repo: 'Comper-Browser-Pro-Lite',
	},
	urls: [
		'https://github.com/tda45/Comper-Browser-Pro-Lite/releases/download/v{version}/Comper-{version}.en-US.win64.installer.exe',
	],
});
