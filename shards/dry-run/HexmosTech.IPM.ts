export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HexmosTech',
		repo: 'Installerpedia',
	},
	urls: [
		'https://github.com/HexmosTech/Installerpedia/releases/download/v{version}/ipm-windows-amd64.exe',
	],
});
