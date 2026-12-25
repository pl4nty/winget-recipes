export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'matkaise',
		repo: 'datahunter_tnt-releases',
	},
	urls: [
		'https://github.com/matkaise/datahunter_tnt-releases/releases/download/{github.rawTag}/DatahunterTNT-{version}-win64.msi',
	],
});
