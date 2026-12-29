// The What's New page lists Alt-Tab Terminator releases newest first. Its first
// entry gives the version, the blog post link (ReleaseNotesUrl) and the changelog.
const page = 'https://www.ntwind.com/software/alttabter/what-is-new.html';

export default defineShard({
	strategy: async () => {
		const html = await fetch(page).then((response) => response.text());
		const {
			captures: { link, short, notes },
		} = Anthelion.match(
			html,
			/<h2><a href="(?<link>blog\/alt-tab-terminator-v(?<short>\d+(?:\.\d+)+)[^"]*\.html)">[^<]*<\/a><\/h2>(?<notes>[\s\S]*?)(?=<p><a href="https:\/\/www\.ntwind\.com\/software\/alttabter\.html">|<hr \/>)/,
		);

		return { version: short!, data: { short, notes, link } };
	},
	urls: ({ data: { short } }) => [
		{
			url: `https://www.ntwind.com/download/AltTabTer_${short}-setup.exe`,
			overrides: { Architecture: 'neutral' },
		},
	],
	releaseNotes: ({ data: { notes, link } }) => ({
		source: 'html',
		sourceUrl: `data:text/html,${encodeURIComponent(notes)}`,
		releaseNotesUrl: new URL(link, 'https://www.ntwind.com/').href,
		cleanup: false,
	}),
});
