export default defineShard({
	strategy: async () => {
		const root = 'https://ftp.nluug.nl/pub/games/PC/guru3d/afterburner/';
		const page = decodeURIComponent(await Anthelion.ky(root).text());
		const [newest] = [
			...page.matchAll(/\[Guru3D\]-MSIAfterburnerSetup(\d+)Beta(\d+)Build(\d+)\.zip/g),
		]
			.map(([file, digits, beta, build]) => ({
				file,
				version: `${digits!.split('').join('.')} Beta ${beta}`,
				build: Number(build),
			}))
			.sort((a, b) => b.build - a.build);
		if (!newest) throw new Error('No installer found');

		return { version: newest.version, data: { file: newest.file } };
	},
	urls: ['https://ftp.nluug.nl/pub/games/PC/guru3d/afterburner/{data.file}'],
});
