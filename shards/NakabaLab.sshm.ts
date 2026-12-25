export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nakaba-lab',
		repo: 'ssh-manager-tui',
	},
	urls: [
		'https://github.com/nakaba-lab/ssh-manager-tui/releases/download/v{version}/sshm-{version}-x86_64-pc-windows-msvc.zip',
	],
});
