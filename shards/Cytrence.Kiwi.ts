export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cytrence.com/software',
		regex:
			/_files\/archives\/(?<file>[0-9a-f]+_[0-9a-f]+)\.zip\?dn=CytrenceKiwi-(?<version>\d+(?:\.\d+)+)-win_x64\.zip/i,
	},
	urls: [
		'https://www.cytrence.com/_files/archives/{captures.file}.zip?dn=CytrenceKiwi-{version}-win_x64.zip',
	],
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://www.cytrence.com/release-notes',
		regex: Anthelion.htmlRegex`Kiwi App v${version} - [^<]*(?:</span>)+</p>\s*(<ul[\s\S]*?</ul>)`,
		releaseNotesUrl: 'https://www.cytrence.com/release-notes',
		cleanup: false,
	}),
});
