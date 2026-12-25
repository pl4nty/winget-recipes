export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ractive',
		repo: 'ff-rdp',
	},
	urls: [
		'https://github.com/ractive/ff-rdp/releases/download/v{version}/ff-rdp-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/ractive/ff-rdp/releases/download/v{version}/ff-rdp-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
