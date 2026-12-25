export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kcl-lang',
		repo: 'cli',
	},
	urls: [
		'https://github.com/kcl-lang/cli/releases/download/v{version}/kcl-v{version}-windows-amd64.zip',
		'https://github.com/kcl-lang/cli/releases/download/v{version}/kcl-v{version}-windows-arm64.zip',
	],
});
