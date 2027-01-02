export default defineShard({
	strategy: async () => {
		const url = 'https://www.ldraw.org/article/104.html';
		const {
			groups: [link, month, revision],
		} = Anthelion.match(
			await Anthelion.ky(url).text(),
			/(files\/aioi\/LDraw_All-In-One-Installer_2024-(\d+)_setup_64Bit_v(\d+)\.exe)/,
			`No 2024 installer on ${url}`,
		);

		return { version: `2024.${month}.${revision}`, data: { url: new URL(link!, url).href } };
	},
	urls: ['{data.url}'],
});
