export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://nabusql.nabu.work/releases/',
		regex: /NabuSQL_(\d+(?:\.\d+)+)_x64-setup\.exe"/i,
	},
	urls: ['https://nabusql.nabu.work/releases/NabuSQL_{version}_x64-setup.exe'],
});
