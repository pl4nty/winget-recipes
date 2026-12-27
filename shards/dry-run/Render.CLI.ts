export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'render-oss',
		repo: 'cli',
	},
	urls: [
		'https://github.com/render-oss/cli/releases/download/v{version}/cli_{version}_windows_amd64.zip',
		'https://github.com/render-oss/cli/releases/download/v{version}/cli_{version}_windows_arm64.zip',
	],
});
