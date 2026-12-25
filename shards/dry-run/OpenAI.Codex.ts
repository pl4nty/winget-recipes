export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openai',
		repo: 'codex',
		tagRegex: /^rust-v/,
	},
	urls: [
		'https://github.com/openai/codex/releases/download/{github.rawTag}/codex-x86_64-pc-windows-msvc.exe.zip',
		'https://github.com/openai/codex/releases/download/{github.rawTag}/codex-aarch64-pc-windows-msvc.exe.zip',
	],
});
