export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lbjlaq',
		repo: 'Antigravity-Manager',
	},
	urls: [
		'https://github.com/lbjlaq/Antigravity-Manager/releases/download/v{version}/Antigravity.Tools_{version}_x64-setup.exe',
		'https://github.com/lbjlaq/Antigravity-Manager/releases/download/v{version}/Antigravity.Tools_{version}_x64_en-US.msi',
	],
});
