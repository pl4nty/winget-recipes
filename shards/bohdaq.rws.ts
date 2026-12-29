export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bohdaq',
		repo: 'rust-web-server',
	},
	urls: [
		'https://github.com/bohdaq/rust-web-server/releases/download/{version}/rws-{version}-x86_64-pc-windows-msvc.zip',
	],
});
