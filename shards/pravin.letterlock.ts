export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pravin',
		repo: 'letterlock',
	},
	urls: [
		'https://github.com/pravin/letterlock/releases/download/v{version}/letterlock-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/pravin/letterlock/releases/download/v{version}/letterlock-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
