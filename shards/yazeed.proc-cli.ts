export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yazeed',
		repo: 'proc-cli',
	},
	urls: [
		'https://github.com/yazeed/proc-cli/releases/download/v{version}/proc-windows-x86_64.exe.zip',
	],
});
