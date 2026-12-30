export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller({
			url: 'https://download.techsmith.com/snagit/releases/snagit.exe',
		});
		const {
			groups: [version],
		} = Anthelion.match(versions.product ?? '', /^(27\.\d+\.\d+)/, 'The newest Snagit is not 2027');

		return { version };
	},
	urls: [
		'https://download.techsmith.com/snagit/releases/{version|.|}/snagit.exe',
		'https://download.techsmith.com/snagit/releases/{version|.|}/snagit.msi',
	],
});
