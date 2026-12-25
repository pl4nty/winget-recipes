export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tosuapp',
		repo: 'tosu',
	},
	urls: [
		'https://github.com/tosuapp/tosu/releases/download/v{version}/tosu-windows-v{version}.zip',
	],
});
