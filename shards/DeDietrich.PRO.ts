export default defineShard({
	strategy: async () => {
		const listing = await fetch(
			'https://pcstwinget.blob.core.windows.net/pc-servicetool-images?restype=container&comp=list',
		).then((response) => response.text());
		const files = [...listing.matchAll(/<Name>De_Dietrich_Pro_(\d+_\d+_\d+)\.msi<\/Name>/g)].map(
			(m) => m[1],
		);
		if (files.length === 0) throw new Error('No De Dietrich PRO MSI found in container listing');
		const file = files
			.sort((a, b) => Anthelion.compareVersions(a.replaceAll('_', '.'), b.replaceAll('_', '.')))
			.at(-1)!;

		return { version: file.replaceAll('_', '.'), data: { file } };
	},
	urls: ({ data: { file } }) => [
		{
			url: `https://pcstwinget.blob.core.windows.net/pc-servicetool-images/De_Dietrich_Pro_${file}.msi`,
			overrides: { Architecture: 'x64' },
		},
	],
});
