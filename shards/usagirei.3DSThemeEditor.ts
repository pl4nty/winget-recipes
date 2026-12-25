export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'usagirei',
		repo: '3DS-Theme-Editor',
	},
	urls: [
		'https://github.com/usagirei/3DS-Theme-Editor/releases/download/v{version}/3DS.Theme.Editor.-.v{version}.zip',
	],
});
