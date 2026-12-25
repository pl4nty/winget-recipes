export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hackjutsu',
		repo: 'Lepton',
	},
	urls: [
		'https://github.com/hackjutsu/Lepton/releases/download/v{version}/Lepton-{version}-win-x64.exe',
		'https://github.com/hackjutsu/Lepton/releases/download/v{version}/Lepton-{version}-win-ia32.exe',
	],
});
