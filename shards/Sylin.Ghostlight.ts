export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sylin-org',
		repo: 'ghostlight',
	},
	urls: [
		'https://github.com/sylin-org/ghostlight/releases/download/v{version}/ghostlight-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
