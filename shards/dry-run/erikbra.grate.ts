export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'grate-devs',
		repo: 'grate',
	},
	urls: [
		'https://github.com/grate-devs/grate/releases/download/{version}/grate-win-x86-self-contained-{version}.zip',
		'https://github.com/grate-devs/grate/releases/download/{version}/grate-win-x64-self-contained-{version}.zip',
		'https://github.com/grate-devs/grate/releases/download/{version}/grate-win-arm64-self-contained-{version}.zip',
		'https://github.com/grate-devs/grate/releases/download/{version}/grate-msi-win-x64-{version}.msi',
		'https://github.com/grate-devs/grate/releases/download/{version}/grate-msi-win-arm64-{version}.msi',
	],
});
