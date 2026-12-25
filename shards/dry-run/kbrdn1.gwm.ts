export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kbrdn1',
		repo: 'gwm-cli',
	},
	urls: [
		'https://github.com/kbrdn1/gwm-cli/releases/download/v{version}/gwm-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
