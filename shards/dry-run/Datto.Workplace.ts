export default defineShard({
	strategy: async () => {
		const page = (await Anthelion.ky('https://us.workplace.datto.com/download').text()).replaceAll(
			/&#x([\da-f]+);/gi,
			(_, code) => String.fromCodePoint(Number.parseInt(code, 16)),
		);
		const {
			groups: [version],
		} = Anthelion.match(page, /DattoWorkplaceSetup_v([\d.]+)\.exe/);
		const base = 'https://us.workplace.datto.com/update/DattoWorkplace';

		return {
			version,
			data: {
				links: [
					`${base}Setup_v${version}.exe`,
					`${base}_x86_v${version}.msi`,
					`${base}_x64_v${version}.msi`,
				],
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
