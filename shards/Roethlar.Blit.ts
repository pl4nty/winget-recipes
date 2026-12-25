export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'roethlar',
		repo: 'Blit',
	},
	urls: [
		'https://github.com/roethlar/Blit/releases/download/v{version}/blit-x86_64-pc-windows-msvc.zip',
	],
});
