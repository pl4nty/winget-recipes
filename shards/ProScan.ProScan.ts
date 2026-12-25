export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.proscan.org/proscan_whats_new.html',
		regex: /<b>Version\s+(\d+\.\d+)<\/b><font[^>]*>&nbsp;\s*Newest Version/i,
	},
	urls: [
		{
			url: 'https://www.proscan.org/ProScan_{version|.|_}.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['ProScan_'],
		},
	],
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://www.proscan.org/proscan_whats_new.html',
		regex: Anthelion.htmlRegex`<b>Version ${version}</b>[\s\S]*?(<ul>[\s\S]*?</ul>)`,
		releaseNotesUrl: 'https://www.proscan.org/proscan_whats_new.html',
		cleanup: false,
	}),
});
