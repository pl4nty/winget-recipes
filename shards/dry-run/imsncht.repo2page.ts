export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'imsncht',
		repo: 'repo2page',
	},
	urls: [
		'https://github.com/imsncht/repo2page/releases/download/v{version}/repo2page_{version}_windows_amd64.zip',
		'https://github.com/imsncht/repo2page/releases/download/v{version}/repo2page_{version}_windows_arm64.zip',
	],
});
