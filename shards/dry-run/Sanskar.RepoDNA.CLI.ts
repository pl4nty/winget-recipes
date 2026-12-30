export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sanskarIN',
		repo: 'RepoDNA',
	},
	urls: [
		'https://github.com/sanskarIN/RepoDNA/releases/download/v{version}/repodna-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/sanskarIN/RepoDNA/releases/download/v{version}/repodna-{version}-aarch64-pc-windows-msvc.zip',
	],
});
