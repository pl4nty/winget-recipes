const base = 'https://remoteplay.dl.playstation.net/remoteplay/module/win';
const exe = `${base}/RemotePlayInstaller.exe`;

export default defineShard({
	strategy: async () => {
		const state = (await Anthelion.ky.head(exe)).headers.get('etag');
		if (!state) {
			throw new Error('No ETag header found');
		}

		// The unversioned InstallShield bootstrapper (3 MB) carries the full build number (e.g. 9.5.0.08040)
		// that names the versioned msi
		const { versions } = await Anthelion.komac.analyzeInstaller(exe);
		const version = versions.product?.trim();
		if (!version) {
			throw new Error('No ProductVersion found');
		}

		return { version, data: { state } };
	},
	urls: ({ version }) => [
		{ url: `${base}/RemotePlayInstaller_${version}_x64.msi`, overrides: { Architecture: 'x64' } },
		{ url: exe, overrides: { Architecture: 'x64' } },
	],
	state: ({ data: { state } }) => state,
});
