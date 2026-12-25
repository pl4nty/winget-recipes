export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dahlia',
		repo: 'hongdown',
	},
	urls: [
		'https://github.com/dahlia/hongdown/releases/download/{version}/hongdown-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/dahlia/hongdown/releases/download/{version}/hongdown-{version}-aarch64-pc-windows-msvc.zip',
	],
});
