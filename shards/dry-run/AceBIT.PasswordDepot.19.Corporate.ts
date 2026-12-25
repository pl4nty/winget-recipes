export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.password-depot.de/download/pdepot19.info',
		regex:
			/edition="CORPORATE"[^>]*\snumber="(?<version>\d+(?:\.\d+)+)"[^>]*\ssetupfile="(?<file>[^"]+\.exe)"/i,
	},
	urls: [
		{
			url: 'https://www.password-depot.de/download/{captures.file}',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.password-depot.de/en/resources/whats-new.htm',
	},
});
