export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vinhnx',
		repo: 'VTCode',
	},
	urls: [
		'https://github.com/vinhnx/VTCode/releases/download/{version}/vtcode-{version}-x86_64-pc-windows-msvc.zip',
	],
});
