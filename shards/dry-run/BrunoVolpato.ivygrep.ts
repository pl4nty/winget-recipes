export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bvolpato',
		repo: 'ivygrep',
	},
	urls: [
		'https://github.com/bvolpato/ivygrep/releases/download/v{version}/ivygrep-v{version}-windows-x86_64.zip',
	],
});
