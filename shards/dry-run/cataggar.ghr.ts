export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cataggar',
		repo: 'ghr',
	},
	urls: [
		'https://github.com/cataggar/ghr/releases/download/v{version}/ghr-{version}-windows-x64.zip',
		'https://github.com/cataggar/ghr/releases/download/v{version}/ghr-{version}-windows-arm64.zip',
	],
});
