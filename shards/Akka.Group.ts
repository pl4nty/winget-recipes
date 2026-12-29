const akka = defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://downloads.akka.io/?delimiter=/',
		regex: /<Prefix>(\d+\.\d+\.\d+)\/<\/Prefix>/i,
	},
	urls: ['https://downloads.akka.io/{version}/akka_windows_amd64_{version}.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://doc.akka.io/reference/release-notes.html',
	},
});

export default {
	'Akka.AkkaCli': akka,
	'Akka.Cli': akka,
};
