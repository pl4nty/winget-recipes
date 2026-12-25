export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'moatazhamada',
		repo: 'ai-omni-skills',
	},
	urls: [
		'https://github.com/moatazhamada/ai-omni-skills/releases/download/{github.rawTag}/omni-skills-windows-x64.exe',
	],
});
