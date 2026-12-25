export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chmln',
		repo: 'sd',
	},
	urls: [
		'https://github.com/chmln/sd/releases/download/v{version}/sd-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
