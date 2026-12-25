export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'getpaseo',
		repo: 'paseo',
	},
	urls: [
		'https://github.com/getpaseo/paseo/releases/download/v{version}/Paseo-Setup-{version}-x64.exe',
		'https://github.com/getpaseo/paseo/releases/download/v{version}/Paseo-Setup-{version}-arm64.exe',
	],
});
