export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'babashka',
		repo: 'babashka',
	},
	urls: [
		'https://github.com/babashka/babashka/releases/download/v{version}/babashka-{version}-windows-amd64.zip',
	],
});
