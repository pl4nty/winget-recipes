export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hwhang0917',
		repo: 'local-eml',
	},
	urls: [
		'https://github.com/hwhang0917/local-eml/releases/download/v{version}/local-eml-windows-amd64.exe',
		'https://github.com/hwhang0917/local-eml/releases/download/v{version}/local-eml-windows-arm64.exe',
	],
});
