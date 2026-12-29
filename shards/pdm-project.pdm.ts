export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pdm-project',
		repo: 'pdm',
	},
	urls: [
		'https://github.com/pdm-project/pdm/releases/download/{version}/pdm-{version}-x86_64-pc-windows-msvc.zip',
	],
});
