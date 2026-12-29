export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aurelitec',
		repo: 'thumbico',
	},
	urls: [
		'https://github.com/aurelitec/thumbico/releases/download/v{version}/Thumbico-{version}-windows-x64-setup.exe',
	],
});
