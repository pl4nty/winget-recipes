export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xgi',
		repo: 'houdoku',
	},
	urls: ['https://github.com/xgi/houdoku/releases/download/v{version}/Houdoku-Setup-{version}.exe'],
});
