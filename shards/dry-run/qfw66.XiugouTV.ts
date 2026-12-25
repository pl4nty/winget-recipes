export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qfw66',
		repo: 'xiugou-tv',
	},
	urls: [
		'https://github.com/qfw66/xiugou-tv/releases/download/v{version}/xiugou-tv-windows-x64-v{version}-setup.exe',
	],
});
