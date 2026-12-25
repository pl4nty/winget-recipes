export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JasonCZMeng',
		repo: 'rolltape',
	},
	urls: [
		'https://github.com/JasonCZMeng/rolltape/releases/download/{github.rawTag}/rolltape.{version}.exe',
	],
});
