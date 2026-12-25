export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ynjmxn',
		repo: 'gengchou',
	},
	urls: [
		'https://github.com/ynjmxn/gengchou/releases/download/v{version}/gengchou-windows-x64.zip',
	],
});
