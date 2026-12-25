export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.grc.com/validrive/version-history.htm',
		regex: /<li>\s*<span class="pointy">\s*v(\d+(?:\.\d+)+)\s*<\/span>/i,
	},
	urls: [
		{
			url: 'https://www.grc.com/files/validrive.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.grc.com/validrive/version-history.htm',
	},
	replace: true,
});
