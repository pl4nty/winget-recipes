export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flyingnobita',
		repo: 'llml',
	},
	urls: [
		'https://github.com/flyingnobita/llml/releases/download/v{version}/llml_{version}_Windows_x86_64.zip',
	],
});
