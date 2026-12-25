export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arcanist-sh',
		repo: 'hx',
	},
	urls: [
		'https://github.com/arcanist-sh/hx/releases/download/v{version}/hx-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
