export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mentebinaria',
		repo: 'dz6',
	},
	urls: [
		'https://github.com/mentebinaria/dz6/releases/download/v{version}/dz6-x86_64-pc-windows-msvc.zip',
	],
});
