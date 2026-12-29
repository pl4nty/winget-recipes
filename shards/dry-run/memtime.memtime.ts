export default defineShard({
	strategy: async () => {
		const { installers } = await Anthelion.ky(
			'https://api.memtime.com/release/v2/app/latest-installers?updateChannel=stable&stage=production',
		).json<{
			installers: {
				windows: Array<{
					arch: string;
					installer_type: string;
					version: string;
					location: string;
					installer: string;
				}>;
			};
		}>();
		const files = ['x64', 'arm64'].map((arch) =>
			installers.windows.find((file) => file.arch === arch && file.installer_type === 'nsis')!,
		);

		return {
			version: files[0]!.version.replace(/(?<=^|\.)0+(?=\d)/g, ''),
			data: {
				links: files.map(
					({ location, installer }) => `https://releases.memtime.com/${location}/${installer}`,
				),
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
