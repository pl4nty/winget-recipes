export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zhitongblog',
		repo: 'solomd',
	},
	urls: [
		'https://github.com/zhitongblog/solomd/releases/download/v{version}/SoloMD_{version}_x64_en-US.msi',
	],
});
