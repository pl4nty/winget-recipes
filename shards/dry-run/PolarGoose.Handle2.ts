export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PolarGoose',
		repo: 'Handle2',
	},
	urls: [
		'https://github.com/PolarGoose/Handle2/releases/download/v{version}/Handle2_x64.zip',
		'https://github.com/PolarGoose/Handle2/releases/download/v{version}/Handle2_ARM64.zip',
	],
});
