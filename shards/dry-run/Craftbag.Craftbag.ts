export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'craftbag',
		repo: 'craftbag',
	},
	urls: [
		'https://github.com/craftbag/craftbag/releases/download/v{version}/craftbag-x86_64-pc-windows-msvc.zip',
	],
});
