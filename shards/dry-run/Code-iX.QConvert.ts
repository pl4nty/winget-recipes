export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Matt-17',
		repo: 'QConvert',
	},
	urls: [
		'https://github.com/Matt-17/QConvert/releases/download/v{version}/QConvert-{version}-x64.msi',
	],
});
