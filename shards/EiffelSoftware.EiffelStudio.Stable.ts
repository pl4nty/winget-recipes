export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://account.eiffel.com/downloads',
		regex: /EiffelStudio\/(?<version>\d+\.\d+)\/(?<rev>\d+)\/Eiffel_\d+\.\d+_rev_\d+-win64\.msi/i,
	},
	urls: [
		{
			url: 'https://www.eiffel.com/cdn/EiffelStudio/{version}/{captures.rev}/Eiffel_{version}_rev_{captures.rev}-win64.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://www.eiffel.org/doc/eiffelstudio/Release_notes_for_EiffelStudio_{version}',
	},
});
