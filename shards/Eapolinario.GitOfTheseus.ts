export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eapolinario',
		repo: 'git-of-theseus',
	},
	urls: [
		'https://github.com/eapolinario/git-of-theseus/releases/download/{github.rawTag}/git-of-theseus-v{version}-aarch64-pc-windows-msvc.zip',
		'https://github.com/eapolinario/git-of-theseus/releases/download/{github.rawTag}/git-of-theseus-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
