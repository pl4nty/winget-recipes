export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ultimaker',
		repo: 'Cura',
	},
	urls: [
		'https://github.com/Ultimaker/Cura/releases/download/{version}/UltiMaker-Cura-{version}-win64-X64.exe',
		'https://github.com/Ultimaker/Cura/releases/download/{version}/UltiMaker-Cura-{version}-win64-X64.msi',
	],
});
