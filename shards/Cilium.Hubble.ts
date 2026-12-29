export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nebula-it',
		repo: 'hubble',
	},
	urls: [
		'https://github.com/nebula-it/hubble/releases/download/v{version}/hubble-386.exe',
		'https://github.com/nebula-it/hubble/releases/download/v{version}/hubble-amd64.exe',
		'https://github.com/nebula-it/hubble/releases/download/v{version}/hubble-arm64.exe',
	],
});
