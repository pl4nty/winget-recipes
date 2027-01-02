export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://solstone.app/download',
		regex:
			/data-label="version"><div>([\d.]+)<\/div><\/td>\s*<td role="cell" data-label="architecture"><div>x64<\/div>/i,
	},
	urls: [
		'https://updates.solstone.app/solstone-journal/release/windows/solstone-journal-{version}-windows-x86_64-setup.exe',
	],
});
