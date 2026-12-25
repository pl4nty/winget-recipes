export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://static.adguard-vpn.com/windows/beta/installer.exe'],
	state: {
		source: 'response-header',
		url: 'https://static.adguard-vpn.com/windows/beta/installer.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: ({ version }) => {
		// Anchors drop the dots and may leave out parts (version-29beta1).
		const anchor = version
			.split('.')
			.map((part) => `(?:${part})?`)
			.join('');

		return {
			source: 'html',
			sourceUrl: 'https://adguard-vpn.com/en/versions/windows/beta.html',
			regex: new RegExp(
				String.raw`id="version-${anchor}(?:beta\d*)?"[\s\S]*?(<div class="version__desc"[\s\S]*?)(?=<div class="version">|</section>)`,
				'i',
			),
			releaseNotesUrl: 'https://adguard-vpn.com/en/versions/windows/beta.html',
			cleanup: false,
		};
	},
});
