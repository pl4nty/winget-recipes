export default defineShard({
	strategy: async () => {
		const {
			captures: { url },
		} = Anthelion.match(
			await Anthelion.ky('https://www.microsoft.com/en-us/download/details.aspx?id=46703').text(),
			/(?<url>https:\/\/download\.microsoft\.com\/[^"]+\/Surface_Diagnostic_Toolkit_for_Business_v[\d.]+)\.msi/,
			'No toolkit installer found',
		);
		const { installers } = await Anthelion.komac.analyzeInstaller({ url: `${url}.msi` });
		const display = installers
			.flatMap(({ appsAndFeaturesEntries }) => appsAndFeaturesEntries)
			.find(({ displayVersion }) => displayVersion)?.displayVersion;
		if (!display) throw new Error('No version in the installer');

		return { version: display.replace(/\.0$/, ''), data: { url } };
	},
	urls: ['{data.url}.msi', '{data.url}_x86.msi'],
});
