export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 't4t5',
		repo: 'caldir',
	},
	urls: [
		'https://github.com/t4t5/caldir/releases/download/v{version}/caldir-x86_64-pc-windows-msvc.zip',
	],
});
