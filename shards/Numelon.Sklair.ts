export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'numelon-oss',
		repo: 'sklair',
	},
	urls: [
		'https://github.com/numelon-oss/sklair/releases/download/v{version}/sklair-windows-amd64.zip',
		'https://github.com/numelon-oss/sklair/releases/download/v{version}/sklair-windows-arm64.zip',
	],
});
