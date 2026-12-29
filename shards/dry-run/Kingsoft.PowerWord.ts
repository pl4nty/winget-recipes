export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.ky(
			'https://report2.iciba.com/report/pc/versionUpdate?version=2022.1.1.0141',
		).json<{ data: { version: string } }>();

		return { version: data.version };
	},
	urls: ['https://download.iciba.com/pc/personal2016/PowerWord.800.12012.exe'],
});
