export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Wangnov',
		repo: 'codex-threadripper',
	},
	urls: [
		'https://github.com/Wangnov/codex-threadripper/releases/download/v{version}/codex-threadripper-x86_64-pc-windows-msvc.msi',
		'https://github.com/Wangnov/codex-threadripper/releases/download/v{version}/codex-threadripper-x86_64-pc-windows-msvc.zip',
	],
});
