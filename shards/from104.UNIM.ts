export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'from104',
		repo: 'unim',
	},
	urls: [
		'https://github.com/from104/unim/releases/download/{github.rawTag}/unim-{version}-x64.msi',
	],
});
