export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nachr-x',
		repo: 'nnstream',
	},
	urls: [
		'https://github.com/nachr-x/nnstream/releases/download/v{version}/nnStream-Host-Setup-{version}-x64.exe',
	],
});
