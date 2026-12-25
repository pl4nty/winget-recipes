export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://software.pa7lim.nl/Doozy/beta/',
		regex: /href="Doozy-(\d+(?:\.\d+)+)\.zip"/i,
	},
	urls: [
		{
			url: 'https://software.pa7lim.nl/Doozy/beta/Doozy-{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
