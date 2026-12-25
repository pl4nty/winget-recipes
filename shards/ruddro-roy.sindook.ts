export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ruddro-roy',
		repo: 'sindook',
	},
	urls: [
		'https://github.com/ruddro-roy/sindook/releases/download/{github.rawTag}/sindook_{version}_windows_amd64.zip',
		'https://github.com/ruddro-roy/sindook/releases/download/{github.rawTag}/sindook_{version}_windows_arm64.zip',
	],
});
