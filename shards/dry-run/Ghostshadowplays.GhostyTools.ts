export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ghostshadowplays',
		repo: 'Ghosty-Tools',
	},
	urls: [
		'https://github.com/Ghostshadowplays/Ghosty-Tools/releases/download/v{version}/GhostyTools-Windows-x64.exe',
	],
});
