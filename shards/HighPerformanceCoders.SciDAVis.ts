export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/scidavis/rss?path=/SciDAVis',
		regex:
			/\/SciDAVis\/(?<major>\d+)\/(?<dir>[^/]+)\/scidavis-(?<version>\d+(?:\.\d+)+)-win-dist\.msi\/download/i,
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/scidavis/files/SciDAVis/{captures.major}/{captures.dir}/scidavis-{version}-win-dist.msi/download',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
