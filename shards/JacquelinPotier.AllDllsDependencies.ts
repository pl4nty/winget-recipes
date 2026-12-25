export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['http://jacquelin.potier.free.fr/exe/AllDllDeps_bin.zip'],
	state: {
		source: 'response-header',
		url: 'http://jacquelin.potier.free.fr/exe/AllDllDeps_bin.zip',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'http://jacquelin.potier.free.fr/AllDllDeps/history.php',
	},
});
