export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rojo-rbx',
		repo: 'rokit',
	},
	urls: [
		'https://github.com/rojo-rbx/rokit/releases/download/v{version}/rokit-{version}-windows-x86_64.zip',
		'https://github.com/rojo-rbx/rokit/releases/download/v{version}/rokit-{version}-windows-aarch64.zip',
	],
});
