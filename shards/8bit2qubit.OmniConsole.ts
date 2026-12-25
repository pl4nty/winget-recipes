export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '8bit2qubit',
		repo: 'OmniConsole',
	},
	urls: [
		'https://github.com/8bit2qubit/OmniConsole/releases/download/{github.rawTag}/OmniConsole_{version}_x64.zip',
	],
});
