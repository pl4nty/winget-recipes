export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'reinartz',
		repo: 'stichos',
	},
	urls: [
		'https://github.com/reinartz/stichos/releases/download/v{version}/stichos-{version}-x86_64-pc-windows-msvc.zip',
	],
});
