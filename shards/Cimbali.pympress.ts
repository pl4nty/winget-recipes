export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cimbali',
		repo: 'pympress',
	},
	urls: [
		'https://github.com/Cimbali/pympress/releases/download/v{version}/pympress-{version}-x86_64.msi',
	],
});
