export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://services.intralinks.com/ILClient/autoupdate/releaseNotes_ILC-WSB.xml',
		path: 'ReleaseNotes.0.Releases.0.Release.0.Version.0',
	},
	urls: ['https://services.intralinks.com/ILClient/autoupdate/ILD-{version}-EN.msi'],
});
