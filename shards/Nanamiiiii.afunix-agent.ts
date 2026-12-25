export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nanamiiiii',
		repo: 'afunix-agent',
	},
	urls: [
		'https://github.com/Nanamiiiii/afunix-agent/releases/download/v{version}/afunix-agent-x86_64-pc-windows-msvc.exe',
	],
});
