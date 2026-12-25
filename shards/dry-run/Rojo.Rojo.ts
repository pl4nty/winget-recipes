export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rojo-rbx',
		repo: 'rojo',
	},
	urls: [
		'https://github.com/rojo-rbx/rojo/releases/download/v{version}/rojo-{version}-windows-x86_64.zip',
	],
});
