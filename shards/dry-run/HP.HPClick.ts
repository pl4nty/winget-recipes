export default defineShard({
	strategy: async () => {
		const {
			data: { softwareTypes },
		} = await Anthelion.ky
			.post(
				'https://support.hp.com/wcc-services/swd-v2/driverDetails?authState=anonymous&template=documentTemplate',
				{
					json: {
						productLineCode: 'GE',
						lc: 'en',
						cc: 'us',
						osTMSId: '1117042031711110499111149613201312551119131',
						osName: 'Windows 11',
						productSeriesOid: 15550865,
					},
				},
			)
			.json<{
				data: {
					softwareTypes: Array<{
						accordionName: string;
						softwareDriversList: Array<{
							latestVersionDriver: { version: string; fileUrl: string };
						}>;
					}>;
				};
			}>();
		const drivers = ['Software', 'IT Advance Installation Package'].map(
			(name) =>
				softwareTypes.find(({ accordionName }) => accordionName === name)!.softwareDriversList[0]!
					.latestVersionDriver,
		);

		return { version: drivers[0]!.version, data: { links: drivers.map(({ fileUrl }) => fileUrl) } };
	},
	urls: ({ data: { links } }) => links,
});
