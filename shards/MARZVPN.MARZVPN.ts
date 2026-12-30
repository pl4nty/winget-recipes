// Releases are tagged with a date, so the version comes from the installer's name.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'amberfield2931',
			repo: 'MARZ-VPN-Apps',
			useLatestEndpoint: true,
			assetRegex: /^MARZ-VPN-Setup-[\d.]+\.exe$/i,
		});
		const url = release.urls().find((link) => /MARZ-VPN-Setup-[\d.]+\.exe$/i.test(link));
		if (!url) throw new Error(`No installer in ${release.rawTag}`);
		const {
			groups: [version],
		} = Anthelion.match(url, /MARZ-VPN-Setup-(\d+(?:\.\d+)+)\.exe$/i);

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
