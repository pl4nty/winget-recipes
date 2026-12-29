// Upstream keeps the leading "v" of the vendor's version label.
export default defineShard({
	strategy: async () => {
		const page = await fetch('https://www.esbconsult.com/esbcalc/esbfincalcpro.htm').then(
			(response) => response.text(),
		);
		const {
			captures: { version },
		} = Anthelion.match(
			page,
			/Pro Trial (?<version>v\d+(?:\.\d+)+)<\/strong>\s*<a href="https:\/\/www\.esbconsult\.com\/esbfincalcpro\.zip"/i,
			'No ESBFinCalc Pro version found',
		);

		return { version, data: { version } };
	},
	version: ({ data: { version } }) => version!,
	urls: ['https://www.esbconsult.com/esbfincalcpro.zip'],
	replace: true,
});
