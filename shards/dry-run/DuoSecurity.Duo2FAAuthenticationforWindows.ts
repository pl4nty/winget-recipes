export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://duo.com/docs/checksums').text();
		const {
			groups: [release],
		} = Anthelion.match(page, /duo-win-login-(\d+(?:\.\d+)+)\.exe/i);
		const link = `https://dl.duosecurity.com/duo-win-login-${release}.exe`;
		const { versions } = await Anthelion.komac.analyzeInstaller(link);
		// The product version ends with a commit hash.
		const version = versions.product?.split('-')[0];
		if (!version) throw new Error(`No version in ${link}`);

		return { version, data: { link } };
	},
	urls: ({ data: { link } }) => [link],
});
