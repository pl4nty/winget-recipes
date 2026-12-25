export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fission',
		repo: 'fission',
	},
	urls: [
		'https://github.com/fission/fission/releases/download/v{version}/fission-v{version}-windows-amd64.exe',
	],
});
