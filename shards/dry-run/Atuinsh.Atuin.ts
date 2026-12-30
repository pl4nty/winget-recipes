export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'atuinsh',
		repo: 'atuin',
	},
	urls: [
		'https://github.com/atuinsh/atuin/releases/download/{github.rawTag}/atuin-x86_64-pc-windows-msvc.zip',
		'https://github.com/atuinsh/atuin/releases/download/{github.rawTag}/atuin-aarch64-pc-windows-msvc.zip',
		'https://github.com/atuinsh/atuin/releases/download/{github.rawTag}/atuin-x86_64-pc-windows-msvc.msi',
		'https://github.com/atuinsh/atuin/releases/download/{github.rawTag}/atuin-aarch64-pc-windows-msvc.msi',
	],
});
