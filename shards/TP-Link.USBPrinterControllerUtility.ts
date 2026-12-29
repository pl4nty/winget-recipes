// TP-Link lists the utility without a version and stores each upload under a dated path. The installer pads the last
// part of its version with a zero (1.22.0104), but the package does not (1.22.104).
export default defineShard({
	strategy: async () => {
		const page = await fetch('https://www.tp-link.com/us/support/download/archer-c7/v5/').then(
			(response) => response.text(),
		);
		const {
			groups: [url],
		} = Anthelion.match(
			page,
			/(https:\/\/static\.tp-link\.com\/upload\/software\/[\d/]+\/USB_Printer_Controller_Utility_Windows\.zip)/,
			'No USB Printer Controller Utility link found',
		);
		const { installers } = await Anthelion.komac.analyzeInstaller(url);
		const version = installers[0]?.appsAndFeaturesEntries[0]?.displayVersion;
		if (!version) throw new Error(`No display version in ${url}`);

		return { version: version.split('.').map(Number).join('.'), data: { url } };
	},
	urls: ({ data: { url } }) => [url],
	replace: true,
});
