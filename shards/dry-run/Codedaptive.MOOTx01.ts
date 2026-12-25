export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'codedaptive',
		repo: 'mootx01-ce',
	},
	urls: [
		'https://github.com/codedaptive/mootx01-ce/releases/download/v{version}/mootx01-{version}-windows-x86_64-setup.exe',
		'https://github.com/codedaptive/mootx01-ce/releases/download/v{version}/mootx01-{version}-windows-arm64-setup.exe',
	],
});
