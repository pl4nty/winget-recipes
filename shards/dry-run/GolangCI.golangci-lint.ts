export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'golangci',
		repo: 'golangci-lint',
	},
	urls: [
		'https://github.com/golangci/golangci-lint/releases/download/v{version}/golangci-lint-{version}-windows-386.zip',
		'https://github.com/golangci/golangci-lint/releases/download/v{version}/golangci-lint-{version}-windows-amd64.zip',
		'https://github.com/golangci/golangci-lint/releases/download/v{version}/golangci-lint-{version}-windows-arm64.zip',
	],
});
