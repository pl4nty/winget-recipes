export default defineShard({
	strategy: async () => {
		const { version, updateSetupPackage } = await Anthelion.ky(
			'https://webdownloads2.ts.fujitsu.com/deskupdate_5_1/data/api/v1/update/5.2.75.0',
		).json<{ version: string; updateSetupPackage: { softwareID: string } }>();

		return {
			version,
			data: {
				links: [
					`https://webdownloads4.ts.fujitsu.com/download/FileDownload/fileDownload.aspx?SoftwareGUID=${updateSetupPackage.softwareID.toUpperCase()}&FileFolder=Downloadfiles&FileTypeExtension=EXE`,
				],
			},
		};
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
