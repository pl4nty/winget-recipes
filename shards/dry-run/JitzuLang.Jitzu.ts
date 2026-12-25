export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jitzulang',
		repo: 'Jitzu',
	},
	urls: [
		'https://github.com/jitzulang/Jitzu/releases/download/v{version}/jitzu-{version}-win-x64.zip',
	],
});
