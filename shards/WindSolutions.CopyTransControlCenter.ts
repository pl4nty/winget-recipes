export default defineShard({
	strategy: async () => {
		const url = 'https://www.copytrans.net/bin/Install_CopyTransControlCenter.exe';
		const { versions } = await Anthelion.komac.analyzeInstaller({ url });
		// The file says 5.0.0.4, the vendor and winget-pkgs write 5.004.
		const [major, ...rest] = versions.product!.split('.');

		return { version: `${major}.${rest.join('')}`, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
	state: { source: 'value', value: '{version}' },
});
