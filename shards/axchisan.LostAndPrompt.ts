export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'axchisan',
		repo: 'lost-and-prompt',
	},
	urls: [
		'https://github.com/axchisan/lost-and-prompt/releases/download/v{version}/LostAndPrompt-{version}-windows-x64-setup.exe',
	],
});
