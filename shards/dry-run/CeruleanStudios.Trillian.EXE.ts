export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://trillian.im/get/windows/').text();
		const {
			groups: [version],
		} = Anthelion.match(page, /Download \(v([\d.]+)\)/);
		const [major, minor] = version.split('.');

		return {
			version,
			data: {
				links: [`https://trillian.im/get/windows/${major}.${minor}/trillian-v${version}.exe`],
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
