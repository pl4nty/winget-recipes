export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nunodacosta',
		repo: 'hangar-ai-cockpit',
	},
	urls: [
		'https://github.com/nunodacosta/hangar-ai-cockpit/releases/download/v{version}/Hangar_Setup.exe',
	],
});
