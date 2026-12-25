export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Vathivis',
		repo: 'paperq',
	},
	urls: [
		'https://github.com/Vathivis/paperq/releases/download/v{version}/paperq-{version}-win-x64-v3.zip',
		'https://github.com/Vathivis/paperq/releases/download/v{version}/paperq-{version}-win-arm64.zip',
	],
});
