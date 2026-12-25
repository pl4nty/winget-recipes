export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.video-comparer.com/download-now.php',
		regex: /VideoComparer_Win64_(?<raw>(?<a>\d+)\.0*(?<b>\d+)\.0*(?<c>\d+))\.exe/i,
	},
	version: '{captures.a}.{captures.b}.{captures.c}',
	urls: [
		'https://www.video-comparer.com/download/VideoComparer_Win64_{captures.raw}.exe',
		'https://www.video-comparer.com/download/VideoComparer_Win32_{captures.raw}.exe',
	],
	releaseNotes: ({ captures }) => ({
		source: 'html',
		sourceUrl: 'https://www.video-comparer.com/download-release-history.php',
		regex: Anthelion.htmlRegex`<h3>Version ${captures.raw!} \([^)]*\)</h3>\s*(<ul>[\s\S]*?</ul>)`,
		releaseNotesUrl: 'https://www.video-comparer.com/download-release-history.php',
		cleanup: false,
	}),
});
