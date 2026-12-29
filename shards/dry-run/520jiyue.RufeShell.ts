export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '520jiyue',
		repo: 'RufeShell',
	},
	urls: [
		'https://github.com/520jiyue/RufeShell/releases/download/v{version}/RufeShell_v{version}_windows_x64-setup.exe',
		'https://github.com/520jiyue/RufeShell/releases/download/v{version}/RufeShell_v{version}_windows_arm64-setup.exe',
	],
});
