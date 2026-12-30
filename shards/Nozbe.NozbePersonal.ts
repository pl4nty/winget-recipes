// The page answers 404 but has the content.
export default defineShard({
	strategy: async () => {
		const page = await fetch('https://nozbe.com/apps').then((response) => response.text());
		const {
			captures: { build, version },
		} = Anthelion.match(
			page,
			/files2\.nozbe\.com\/(?<build>\d+)\/NozbeClassicSetup-(?<version>\d+(?:\.\d+)+)\.exe/,
		);

		return { version, data: { build } };
	},
	urls: ['https://files2.nozbe.com/{data.build}/NozbeClassicSetup-{version}.exe'],
});
