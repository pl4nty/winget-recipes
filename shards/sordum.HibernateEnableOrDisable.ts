export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sordum.org/9502/',
		regex: /<title>Hibernate Enable or Disable v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.sordum.org/files/download/hibernate-enable-or-disable/Hibernate.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['Hibernate/Hibernate.exe'],
		},
		{
			url: 'https://www.sordum.org/files/download/hibernate-enable-or-disable/Hibernate.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['Hibernate/Hibernate_x64.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.sordum.org/9502/',
	},
});
