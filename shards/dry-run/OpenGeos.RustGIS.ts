export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'opengeos',
		repo: 'RustGIS',
	},
	urls: [
		'https://github.com/opengeos/RustGIS/releases/download/v{version}/RustGIS-{version}-windows-x86_64-setup.exe',
		'https://github.com/opengeos/RustGIS/releases/download/v{version}/RustGIS-{version}-windows-x86_64.msi',
	],
});
