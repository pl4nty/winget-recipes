export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'luynrs',
		repo: 'justray',
	},
	urls: [
		'https://github.com/luynrs/justray/releases/download/v{version}/justray-{version}-windows-amd64.zip',
		'https://github.com/luynrs/justray/releases/download/v{version}/justray-{version}-windows-arm64.zip',
	],
});
