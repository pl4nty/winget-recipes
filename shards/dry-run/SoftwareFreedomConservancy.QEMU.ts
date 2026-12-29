export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://qemu.weilnetz.de/?F=0').text();
		const releases = [
			...page.matchAll(
				/<strong>(\d{4})-(\d{1,2})[-.](\d{1,2})<\/strong>: New QEMU installer \((\d+(?:\.\d+)+)\)/g,
			),
		];
		const [, year, month, day, version] = releases.sort((a, b) =>
			b[4]!.localeCompare(a[4]!, 'en', { numeric: true }),
		)[0]!;
		const date = `${year}${month!.padStart(2, '0')}${day!.padStart(2, '0')}`;

		return {
			version: version!,
			data: {
				links: [
					`https://qemu.weilnetz.de/w64/${year}/qemu-w64-setup-${date}.exe`,
					`https://qemu.weilnetz.de/aarch64/${year}/qemu-arm-setup-${date}.exe`,
				],
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
