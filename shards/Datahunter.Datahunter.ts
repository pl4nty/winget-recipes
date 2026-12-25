export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'matkaise',
		repo: 'datahunter-releases',
	},
	urls: [
		'https://github.com/matkaise/datahunter-releases/releases/download/{github.rawTag}/Datahunter-{version}-win64.msi',
	],
});
