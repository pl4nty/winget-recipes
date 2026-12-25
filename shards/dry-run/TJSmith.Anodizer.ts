export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tj-smith47',
		repo: 'anodizer',
	},
	urls: [
		'https://github.com/tj-smith47/anodizer/releases/download/v{version}/anodizer-{version}-windows-arm64.zip',
		'https://github.com/tj-smith47/anodizer/releases/download/v{version}/anodizer-{version}-windows-amd64.zip',
	],
});
