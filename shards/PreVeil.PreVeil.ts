// The MSI lives under a per-build commit hash on the vendor's S3 bucket, linked from the
// install-latest-release page as "Download PreVeil vx.y.z". The product updates post can announce a
// version before that link changes, so it is used only for the notes of the linked version.
export default defineShard({
	strategy: async () => {
		const download = await fetch('https://www.preveil.com/install-latest-release/', {
			headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' },
		}).then((response) => response.text());
		const {
			captures: { url, version },
		} = Anthelion.match(
			download,
			/(?<url>https:\/\/s3\.amazonaws\.com\/pv-bin-storage\/ci\/desktop\/win\/[0-9a-f]{40}\/PreVeilInstaller\.msi)"[^>]*>Download PreVeil v(?<version>\d+(?:\.\d+)+)/,
			'No Windows MSI link found on the PreVeil download page',
		);

		const page = 'https://www.preveil.com/blog/product-updates/';
		const blog = await fetch(page).then((response) => response.text());
		const {
			captures: { notes },
		} = Anthelion.match(
			blog,
			new RegExp(
				`<h2[^>]*>Version ${version.replaceAll('.', '\\.')} \\|[^<]*</h2>(?<notes>[\\s\\S]*?)(?=<h2 |</section>)`,
			),
			`No notes for ${version} on the product updates post`,
		);

		return { version, data: { url, notes, page } };
	},
	urls: ({ data: { url } }) => [{ url, overrides: { Architecture: 'x64' } }],
	releaseNotes: ({ data: { notes, page } }) => ({
		source: 'html',
		sourceUrl: `data:text/html,${encodeURIComponent(notes.replace(/<p[^>]*><a [^>]*>Download Version[^<]*<\/a><\/p>/, ''))}`,
		releaseNotesUrl: page,
		cleanup: false,
	}),
});
