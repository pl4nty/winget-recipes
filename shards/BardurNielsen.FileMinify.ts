export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bardurnielsen',
		repo: 'file-minify',
	},
	urls: [
		'https://github.com/bardurnielsen/file-minify/releases/download/v{version}/FileMinify-Setup-{version}.exe',
	],
});
