// The product pages link the current per-language MSIs as e-5wwww-17-swde-<code>.msi and
// e-5wwww-17-swus-<code>.msi, where the code is the version without its dot (494 is 4.94).
// The German page is updated first, so the highest code that has both MSIs wins.
const site = 'https://www.wut.de';

export default defineShard({
	strategy: async () => {
		const pages = await Promise.all(
			['e-5wwww-10-inde-000.php', 'e-5wwww-10-inus-000.php'].map((page) =>
				fetch(`${site}/${page}`).then((response) => response.text()),
			),
		);
		const codes = (language: string) =>
			pages.flatMap((page) =>
				[...page.matchAll(new RegExp(`e-5wwww-17-sw${language}-(\\d{3,})\\.msi`, 'g'))].map(
					([, code]) => code!,
				),
			);
		const english = codes('us');
		const code = codes('de')
			.filter((code) => english.includes(code))
			.sort((a, b) => Number(b) - Number(a))[0];
		if (!code) throw new Error('No OPC Server MSIs found');

		return { version: `${code.slice(0, 1)}.${code.slice(1)}`, data: { code } };
	},
	urls: ({ data: { code } }) =>
		['de', 'us'].map((language) => `${site}/download/tools/e-5wwww-17-sw${language}-${code}.msi`),
});
