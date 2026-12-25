export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sigoden',
		repo: 'opscan',
	},
	urls: [
		'https://github.com/sigoden/opscan/releases/download/v{version}/opscan-v{version}-i686-pc-windows-msvc.zip',
		'https://github.com/sigoden/opscan/releases/download/v{version}/opscan-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
