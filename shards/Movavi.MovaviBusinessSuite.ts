const url = 'https://cs18.movavi.com/dl/businessuite/MovaviBusinessSuiteSetup_x64.exe';

export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(url);
		const found = versions.product;
		const {
			groups: [version],
		} = Anthelion.match(found, /^(\d+\.\d+\.\d+)/, `No version in ${url}`);

		return { version, data: { url } };
	},
	urls: [url],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
