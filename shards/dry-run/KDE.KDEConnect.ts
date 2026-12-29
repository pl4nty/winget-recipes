export default defineShard({
	strategy: async () => {
		const url = 'https://kdeconnect.kde.org/download.html';
		const page = await Anthelion.ky(url).text();
		const links = [/([^"'\s<>]*?kdeconnect-kde-windows-cl-msvc\d+-x86_64\.exe)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0], url).href,
		);
		const {
			groups: [version],
		} = Anthelion.match(decodeURIComponent(links[0]!), /\/(\d+(?:\.\d+)+)\//i);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
