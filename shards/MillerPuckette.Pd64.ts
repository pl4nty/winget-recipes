export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://puredata.info/downloads/pure-data',
		regex: /releases\/(\d+\.\d+-\d+)-pd64"/i,
	},
	urls: [
		{
			url: 'https://puredata.info/downloads/pure-data/releases/{version}-pd64/Pd64-{version}.windows-installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
