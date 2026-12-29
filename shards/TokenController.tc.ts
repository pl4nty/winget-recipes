export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tokencontroller',
		repo: 'tokencontroller',
	},
	urls: [
		'https://github.com/tokencontroller/tokencontroller/releases/download/v{version}/tc-x86_64-pc-windows-msvc.zip',
		'https://github.com/tokencontroller/tokencontroller/releases/download/v{version}/tc-aarch64-pc-windows-msvc.zip',
	],
});
