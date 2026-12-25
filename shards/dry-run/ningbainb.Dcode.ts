export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ningbainb',
		repo: 'Dcode',
	},
	urls: [
		'https://github.com/ningbainb/Dcode/releases/download/v{version}/Dcode-Setup-{version}-x64.exe',
	],
});
