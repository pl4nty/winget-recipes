export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://github.com/smlnj/legacy/tags',
		regex: /\/smlnj\/legacy\/releases\/tag\/v(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://smlnj.cs.uchicago.edu/dist/working/{version}/smlnj-{version}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.smlnj.org/dist/working/{version}/HISTORY.html',
	},
});
