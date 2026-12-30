export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yacm-app',
		repo: 'yacm',
	},
	urls: [
		'https://github.com/yacm-app/yacm/releases/download/v{version}/yacm-{version}-windows-x64.zip',
		'https://github.com/yacm-app/yacm/releases/download/v{version}/yacm-{version}-windows-arm64.zip',
	],
});
