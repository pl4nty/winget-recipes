export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jtsang4',
		repo: 'nettune',
	},
	urls: [
		'https://github.com/jtsang4/nettune/releases/download/v{version}/nettune-windows-amd64.exe',
		'https://github.com/jtsang4/nettune/releases/download/v{version}/nettune-windows-arm64.exe',
	],
});
