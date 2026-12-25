export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'carthage-software',
		repo: 'mago',
	},
	urls: [
		'https://github.com/carthage-software/mago/releases/download/{version}/mago-{version}-x86_64-pc-windows-msvc.zip',
	],
});
