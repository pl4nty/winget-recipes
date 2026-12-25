export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://nlnetlabs.nl/downloads/unbound/',
		regex: /href="unbound_setup_(\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: [
		{
			url: 'https://nlnetlabs.nl/downloads/unbound/unbound_setup_{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://nlnetlabs.nl/downloads/unbound/unbound_setup_{version}-w32.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		source: 'github',
		owner: 'NLnetLabs',
		repo: 'unbound',
		tag: 'release-{version}',
	},
});
