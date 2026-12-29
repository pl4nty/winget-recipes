export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ArshPunisher',
		repo: 'fuselane',
	},
	urls: [
		'https://github.com/ArshPunisher/fuselane/releases/download/v{version}/Fuselane_{version}_windows-x64-setup.exe',
	],
});
