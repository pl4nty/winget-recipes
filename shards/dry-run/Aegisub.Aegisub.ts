export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TypesettingTools',
		repo: 'Aegisub',
	},
	urls: [
		'https://github.com/TypesettingTools/Aegisub/releases/download/v{version}/Aegisub-{version}-x64.exe',
	],
});
