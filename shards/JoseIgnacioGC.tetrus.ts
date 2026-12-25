export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JoseIgnacioGC',
		repo: 'tetrus',
	},
	urls: [
		'https://github.com/JoseIgnacioGC/tetrus/releases/download/{github.rawTag}/tetrus-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
