export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://lwks.com/releases').text();
		const {
			groups: [link, release, build],
		} = Anthelion.match(
			page,
			/(https:\/\/cdn\.lwks\.com\/releases\/[\d.]+\/Lightworks-(\d+(?:\.\d+)+)-(\d+)\.exe)/,
		);

		return { version: `${release}.${build}`, data: { links: [link] } };
	},
	urls: ({ data: { links } }) => links,
});
