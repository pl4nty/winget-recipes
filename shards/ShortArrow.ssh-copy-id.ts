export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ShortArrow',
		repo: 'ssh-copy-id',
	},
	urls: [
		'https://github.com/ShortArrow/ssh-copy-id/releases/download/v{version}/ssh-copy-id-x86_64-pc-windows-msvc.zip',
	],
});
