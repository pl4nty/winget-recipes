export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'irsync-dev',
		repo: 'irsync',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/irsync-dev/irsync/releases/download/v{version}/irsync-x86_64-pc-windows-msvc.zip',
		'https://github.com/irsync-dev/irsync/releases/download/v{version}/irsync-aarch64-pc-windows-msvc.zip',
	],
});
