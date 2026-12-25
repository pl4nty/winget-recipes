export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lobehub',
		repo: 'lobehub',
	},
	urls: [
		'https://github.com/lobehub/lobehub/releases/download/v{version}/LobeHub-{version}-setup.exe',
	],
});
