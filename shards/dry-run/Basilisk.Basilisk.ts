export default defineShard({
	strategy: async () => {
		// Each architecture has its own build ID, which names the installer
		const [x86, x64] = await Promise.all(
			['WINNT_x86-msvc', 'WINNT_x86_64-msvc'].map(async (arch) => {
				const feed = await fetch(
					`https://aus.basilisk-browser.org/?application=basilisk&arch=${arch}&channel=release&force=1`,
				).then((response) => response.text());
				const update =
					/<update\b[^>]*\bappVersion="(?<version>[^"]+)"[^>]*\bbuildID="(?<build>\d+)"/i.exec(
						feed,
					)?.groups;
				if (!update?.version || !update.build) throw new Error(`No update for ${arch}`);
				return update as { version: string; build: string };
			}),
		);
		if (x86.version !== x64.version)
			throw new Error(`Inconsistent versions: ${x86.version} / ${x64.version}`);

		return { version: x64.version, data: { x86, x64 } };
	},
	urls: ({ data: { x86, x64 } }) => [
		`https://dl.basilisk-browser.org/basilisk-${x86.build}.win32.installer.exe`,
		`https://dl.basilisk-browser.org/basilisk-${x64.build}.win64.installer.exe`,
	],
});
