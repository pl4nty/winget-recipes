export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JohanChane',
		repo: 'clashtui',
	},
	urls: [
		'https://github.com/JohanChane/clashtui/releases/download/v{version}/clashtui-windows-amd64-v{version}.zip',
	],
});
