export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'doyuli',
		repo: 'sotto',
	},
	urls: [
		'https://github.com/doyuli/sotto/releases/download/v{version}/sotto-setup-{version}-amd64.exe',
		'https://github.com/doyuli/sotto/releases/download/v{version}/sotto-setup-{version}-arm64.exe',
	],
});
