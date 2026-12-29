export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thecont1',
		repo: 'srvm',
	},
	urls: [
		'https://github.com/thecont1/srvm/releases/download/v{version}/srvm-aarch64-pc-windows-msvc.zip',
		'https://github.com/thecont1/srvm/releases/download/v{version}/srvm-x86_64-pc-windows-msvc.zip',
	],
});
