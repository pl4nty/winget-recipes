export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qutebrowser',
		repo: 'qutebrowser',
	},
	urls: [
		'https://github.com/qutebrowser/qutebrowser/releases/download/v{version}/qutebrowser-{version}-amd64.exe',
	],
});
