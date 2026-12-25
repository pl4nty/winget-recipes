export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Wangnov',
		repo: 'Codex-App-Manager',
	},
	urls: [
		'https://github.com/Wangnov/Codex-App-Manager/releases/download/v{version}/CodexAppManager_{version}_x64-setup.exe',
		'https://github.com/Wangnov/Codex-App-Manager/releases/download/v{version}/CodexAppManager_{version}_arm64-setup.exe',
	],
});
