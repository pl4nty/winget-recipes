export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OfficeDev',
		repo: 'microsoft-365-agents-toolkit',
		method: 'api-sort',
		tagRegex: /^microsoft-365-agents-playground@/,
		perPage: 100,
	},
	urls: [
		'https://github.com/OfficeDev/microsoft-365-agents-toolkit/releases/download/{github.rawTag}/agentsplayground-win32-x64.zip',
	],
});
