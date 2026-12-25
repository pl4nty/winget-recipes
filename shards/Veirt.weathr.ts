export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Veirt',
		repo: 'weathr',
	},
	urls: [
		'https://github.com/Veirt/weathr/releases/download/v{version}/weathr-windows-amd64.exe',
		'https://github.com/Veirt/weathr/releases/download/v{version}/weathr-windows-arm64.exe',
	],
});
