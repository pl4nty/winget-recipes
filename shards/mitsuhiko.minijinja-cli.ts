export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mitsuhiko',
		repo: 'minijinja',
	},
	urls: [
		'https://github.com/mitsuhiko/minijinja/releases/download/{version}/minijinja-cli-x86_64-pc-windows-msvc.zip',
		'https://github.com/mitsuhiko/minijinja/releases/download/{version}/minijinja-cli-aarch64-pc-windows-msvc.zip',
	],
});
