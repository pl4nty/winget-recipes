export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'inbjo',
		repo: 'MirrorProxy',
	},
	urls: [
		'https://github.com/inbjo/MirrorProxy/releases/download/v{version}/mirrorproxy-client-x86_64-pc-windows-msvc.zip',
		'https://github.com/inbjo/MirrorProxy/releases/download/v{version}/mirrorproxy-client-aarch64-pc-windows-msvc.zip',
	],
});
