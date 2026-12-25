export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cod-e-Codes',
		repo: 'marchat',
	},
	urls: [
		'https://github.com/Cod-e-Codes/marchat/releases/download/v{version}/marchat-v{version}-windows-amd64.zip',
	],
});
