export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mvdicarlo',
		repo: 'postybirb-plus',
	},
	urls: [
		'https://github.com/mvdicarlo/postybirb-plus/releases/download/v{version}/postybirb-plus-setup-{version}.exe',
	],
});
