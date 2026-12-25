export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'markmckinnon',
		repo: 'cLeapp',
	},
	urls: [
		'https://github.com/markmckinnon/cLeapp/releases/download/{github.rawTag}/cLeapp-{version}-Executables.zip',
	],
});
