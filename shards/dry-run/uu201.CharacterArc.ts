export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'uu201',
		repo: 'character-arc',
	},
	urls: [
		'https://github.com/uu201/character-arc/releases/download/v{version}/CharacterArc-{version}-x64-setup.exe',
		'https://github.com/uu201/character-arc/releases/download/v{version}/CharacterArc-{version}-arm64-setup.exe',
	],
});
