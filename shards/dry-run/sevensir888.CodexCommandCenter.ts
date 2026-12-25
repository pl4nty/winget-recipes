export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sevensir888',
		repo: 'codex-command-center',
	},
	urls: [
		'https://github.com/sevensir888/codex-command-center/releases/download/v{version}/Codex.Command.Center_{version}_x64-setup.exe',
		'https://github.com/sevensir888/codex-command-center/releases/download/v{version}/Codex.Command.Center_{version}_x64_en-US.msi',
	],
});
