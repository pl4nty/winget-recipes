export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'winfsp',
		repo: 'sshfs-win',
	},
	urls: [
		'https://github.com/winfsp/sshfs-win/releases/download/{github.rawTag}/sshfs-win-{version}-x64.msi',
		'https://github.com/winfsp/sshfs-win/releases/download/{github.rawTag}/sshfs-win-{version}-x86.msi',
	],
});
