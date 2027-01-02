export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'n2ns',
		repo: 'hyperhand',
	},
	urls: [
		'https://github.com/n2ns/hyperhand/releases/download/v{version}/hyperhand-{version}-windows-amd64-setup.exe',
	],
});
