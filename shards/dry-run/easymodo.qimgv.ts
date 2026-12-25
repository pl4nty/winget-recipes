export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'easymodo',
		repo: 'qimgv',
	},
	urls: [
		'https://github.com/easymodo/qimgv/releases/download/v{version}/qimgv-x64_{version}-video.exe',
	],
});
