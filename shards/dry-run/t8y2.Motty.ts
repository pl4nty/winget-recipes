export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 't8y2',
		repo: 'motty',
	},
	urls: [
		'https://github.com/t8y2/motty/releases/download/v{version}/motty-{version}-windows-amd64-setup.exe',
		'https://github.com/t8y2/motty/releases/download/v{version}/motty-{version}-windows-arm64-setup.exe',
	],
});
