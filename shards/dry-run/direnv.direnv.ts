export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'direnv',
		repo: 'direnv',
	},
	urls: [
		'https://github.com/direnv/direnv/releases/download/v{version}/direnv.windows-386.exe',
		'https://github.com/direnv/direnv/releases/download/v{version}/direnv.windows-amd64.exe',
		'https://github.com/direnv/direnv/releases/download/v{version}/direnv.windows-arm64.exe',
	],
});
