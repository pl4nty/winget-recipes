export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'surco-app',
		repo: 'surco-releases',
	},
	urls: [
		'https://github.com/surco-app/surco-releases/releases/download/v{version}/Surco-{version}-winget.exe',
	],
});
