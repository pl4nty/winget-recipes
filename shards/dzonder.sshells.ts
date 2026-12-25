export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dzonder',
		repo: 'sshells',
	},
	urls: [
		'https://github.com/dzonder/sshells/releases/download/{github.rawTag}/sshells.exe-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
