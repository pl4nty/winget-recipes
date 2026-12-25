export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'texstudio-org',
		repo: 'texstudio',
	},
	urls: [
		'https://github.com/texstudio-org/texstudio/releases/download/{version}/texstudio-{version}-win-qt6-signed.exe',
	],
});
