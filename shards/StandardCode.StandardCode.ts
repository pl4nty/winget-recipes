export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'admin001-bit',
		repo: 'standardcode',
	},
	urls: [
		'https://github.com/admin001-bit/standardcode/releases/download/v{version}/standardcode-windows-x64.exe',
	],
});
