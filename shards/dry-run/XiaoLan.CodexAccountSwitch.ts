export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'isxlan0',
		repo: 'Codex_AccountSwitch',
	},
	urls: [
		'https://github.com/isxlan0/Codex_AccountSwitch/releases/download/v{version}/Codex_AccountSwitch_Setup_windows_x86_v{version}.exe',
		'https://github.com/isxlan0/Codex_AccountSwitch/releases/download/v{version}/Codex_AccountSwitch_Setup_windows_x64_v{version}.exe',
		{
			url: 'https://github.com/isxlan0/Codex_AccountSwitch/releases/download/v{version}/Codex_AccountSwitch_Setup_windows_arm_v{version}.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
