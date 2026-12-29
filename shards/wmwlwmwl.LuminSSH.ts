export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wmwlwmwl',
		repo: 'LumeTerm',
	},
	urls: [
		'https://github.com/wmwlwmwl/LumeTerm/releases/download/v{version}/LumeTerm-{version}-windows-amd64-installer.exe',
	],
});
