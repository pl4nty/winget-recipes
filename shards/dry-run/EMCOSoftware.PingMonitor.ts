export default defineShard({
	strategy: async () => {
		const base = 'https://storage.emcosoftware.com/autoupdate/pingmonitor';
		const {
			groups: [major],
		} = Anthelion.match(await Anthelion.ky(`${base}/MajorUpdate.xml`).text(), /<VERSION>([\d.]+)</);
		const {
			groups: [version],
		} = Anthelion.match(
			await Anthelion.ky(`${base}/v${major}/Update.xml`).text(),
			/<VERSION>([\d.]+)</,
		);

		return { version };
	},
	urls: ['https://storage.emcosoftware.com/download/pingmonitor/PingMonitorSetup.exe'],
});
