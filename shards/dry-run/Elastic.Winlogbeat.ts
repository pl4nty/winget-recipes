export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.elastic.co/docs/release-notes/beats',
		regex: /-notes-(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://artifacts.elastic.co/downloads/beats/winlogbeat/winlogbeat-{version}-windows-x86_64.msi',
		'https://artifacts.elastic.co/downloads/beats/winlogbeat/winlogbeat-{version}-windows-x86_64.zip',
	],
});
