export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jendrikseipp',
		repo: 'rednotebook',
	},
	urls: [
		'https://github.com/jendrikseipp/rednotebook/releases/download/v{version}/rednotebook-{version}.exe',
	],
});
