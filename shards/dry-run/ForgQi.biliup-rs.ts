export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'biliup',
		repo: 'biliup-rs',
	},
	urls: [
		'https://github.com/biliup/biliup-rs/releases/download/v{version}/biliupR-v{version}-x86_64-windows.zip',
	],
});
