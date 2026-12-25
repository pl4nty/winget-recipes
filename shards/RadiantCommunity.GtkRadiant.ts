export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://icculus.org/gtkradiant/downloads.html',
		regex: /downloads\/(?<dir>\d+\.\d+)\/GtkRadiant-(?<version>\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://icculus.org/gtkradiant/downloads/{captures.dir}/GtkRadiant-{version}.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://icculus.org/gtkradiant/downloads.html',
	},
});
