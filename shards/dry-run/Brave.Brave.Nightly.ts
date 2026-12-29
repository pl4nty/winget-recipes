const base = 'https://versions.brave.com/latest';

export default defineShard({
	strategy: async () => {
		const brave = (await fetch(`${base}/nightly-windows-x64.version`).then((r) => r.text())).trim();
		if (!/^\d+(?:\.\d+)+$/.test(brave)) throw new Error(`Unexpected Brave version: ${brave}`);

		// The package version is prefixed with the Chromium major version
		const versions = (await fetch(`${base}/brave-versions.json`).then((r) => r.json())) as Record<
			string,
			{ dependencies?: { chrome?: string } }
		>;
		const chromium = /^(\d+)\./.exec(versions[`v${brave}`]?.dependencies?.chrome ?? '')?.[1];
		if (!chromium) throw new Error(`Chromium version of Brave ${brave} not found`);

		const download = `https://github.com/brave/brave-browser/releases/download/v${brave}`;
		return { version: `${chromium}.${brave}`, data: { download } };
	},
	urls: ({ data: { download } }) =>
		(
			[
				['Setup32.exe', 'x86'],
				['Setup.exe', 'x64'],
				['SetupArm64.exe', 'arm64'],
			] as const
		).flatMap(([suffix, architecture]) => [
			{
				url: `${download}/BraveBrowserStandaloneSilentNightly${suffix}`,
				overrides: { Architecture: architecture },
			},
			{
				url: `${download}/BraveBrowserStandaloneNightly${suffix}`,
				overrides: { Architecture: architecture },
			},
		]),
});
