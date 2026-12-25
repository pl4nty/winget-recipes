export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'UltimateHackingKeyboard',
		repo: 'agent',
	},
	urls: [
		'https://github.com/UltimateHackingKeyboard/agent/releases/download/v{version}/UHK.Agent-{version}-win-ia32.exe',
		'https://github.com/UltimateHackingKeyboard/agent/releases/download/v{version}/UHK.Agent-{version}-win-x64.exe',
	],
});
