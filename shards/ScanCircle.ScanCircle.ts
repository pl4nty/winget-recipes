// The portable scanner is served by an unversioned PHP endpoint without ETag, Last-Modified or
// Content-Length, so the (small, ~240 KB) file's hash is the state and the version comes from the exe.
const url = 'https://www.scancircle.com/en/scanner/portable/www';

export default defineShard({
	strategy: async () => {
		const { sha256, versions } = await Anthelion.komac.analyzeInstaller(url);
		const version = versions.product?.trim();
		if (!version) throw new Error('No ProductVersion found in the ScanCircle scanner');

		return { version, data: { sha256 } };
	},
	state: ({ data: { sha256 } }) => sha256,
	urls: [url],
	replace: true,
});
