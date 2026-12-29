export default defineShard({
	strategy: async () => {
		const { version, rawTag } = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'KatKoyn',
			repo: 'katkoyn-client',
		});
		const base = `https://github.com/KatKoyn/katkoyn-client/releases/download/${rawTag}`;

		return { version: version.replace(/^(\d+\.\d+)\.0$/, '$1'), data: { base } };
	},
	urls: ({ data: { base } }) => [`${base}/KatKoyn-Wallet-x86_64-win.zip`],
});
