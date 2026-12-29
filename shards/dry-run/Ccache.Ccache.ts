export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ccache',
		repo: 'ccache',
	},
	urls: [
		'https://github.com/ccache/ccache/releases/download/v{version}/ccache-{version}-windows-x86_64.zip',
		'https://github.com/ccache/ccache/releases/download/v{version}/ccache-{version}-windows-aarch64.zip',
	],
});
