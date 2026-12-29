const installers = [
	['Setup32.exe', 'x86'],
	['Setup.exe', 'x64'],
	['SetupArm64.exe', 'arm64'],
] as const;

const APP_ID = '{CB2150F2-595F-4633-891A-E39720CE0531}';
const CHANNELS = ['x86-dev', 'x64-dev', 'arm64-dev'];

const base = 'https://versions.brave.com/latest';

export default {
	// The package version is prefixed with the Chromium major version
	'Brave.Brave': defineShard({
		strategy: async () => {
			const brave = (
				await fetch(`${base}/release-windows-x64.version`).then((r) => r.text())
			).trim();
			if (!/^\d+(?:\.\d+)+$/.test(brave)) throw new Error(`Unexpected Brave version: ${brave}`);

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
					url: `${download}/BraveBrowserStandaloneSilent${suffix}`,
					overrides: { Architecture: architecture },
				},
				{
					url: `${download}/BraveBrowserStandalone${suffix}`,
					overrides: { Architecture: architecture },
				},
			]),
	}),
	// versions.brave.com lags behind GitHub for this channel. Releases are named "Beta v1.103.55 (Chromium 160.0.8195.60)" and
	// installers can be uploaded later, so take the newest Beta release that has all of them.
	// The package version is prefixed with the Chromium major version
	'Brave.Brave.Beta': defineShard({
		strategy: async () => {
			const { data: releases } = await Anthelion.github.rest.repos.listReleases({
				owner: 'brave',
				repo: 'brave-browser',
				per_page: 100,
			});

			for (const release of releases) {
				const name = /^Beta v(\d+(?:\.\d+)+)\b.*Chromium (\d+)\./.exec(release.name ?? '');
				if (release.draft || !name) continue;
				const urls = installers.flatMap(([suffix, architecture]) =>
					['StandaloneSilentBeta', 'StandaloneBeta'].flatMap((kind) => {
						const asset = release.assets.find(
							(asset) => asset.name === `BraveBrowser${kind}${suffix}`,
						);
						return asset
							? [{ url: asset.browser_download_url, overrides: { Architecture: architecture } }]
							: [];
					}),
				);
				if (urls.length < 2 * installers.length) continue;

				return { version: `${name[2]}.${name[1]}`, data: { urls } };
			}

			throw new Error('No Brave Beta release with all Windows installers found');
		},
		urls: ({ data: { urls } }) => urls,
	}),
	// Brave's Omaha update server answers one <app> per channel/architecture.
	'Brave.Brave.Dev': defineShard({
		strategy: async () => {
			const apps = CHANNELS.map(
				(ap) =>
					`<app appid="${APP_ID}" ap="${ap}" version="" nextversion="" lang="" brand="" client=""><updatecheck /></app>`,
			).join('');
			const xml = await fetch('https://updates.bravesoftware.com/service/update2', {
				method: 'POST',
				headers: { 'Content-Type': 'application/xml' },
				body: `<?xml version="1.0" encoding="UTF-8"?><request protocol="3.0" updaterversion="1" ismachine="0" sessionid="{${crypto.randomUUID()}}" requestid="{${crypto.randomUUID()}}"><os platform="win" version="10" sp="" arch="x64" />${apps}</request>`,
			}).then((response) => response.text());

			const installers = [...xml.matchAll(/<app\b[\s\S]*?<\/app>/gi)].map(([app]) => {
				const codebase = /codebase="(https:\/\/updates-cdn\.bravesoftware\.com\/[^"]+\/)"/i.exec(
					app,
				)?.[1];
				const version = /<manifest\s+version="(\d+(?:\.\d+)+)"/i.exec(app)?.[1];
				const name = /<package\s+name="([^"]+\.exe)"/i.exec(app)?.[1];
				if (!codebase || !version || !name)
					throw new Error('Brave Dev update check returned no installer');
				return { version, url: `${codebase}${name}` };
			});
			if (installers.length !== CHANNELS.length) throw new Error('Missing Brave Dev architecture');
			const versions = new Set(installers.map((installer) => installer.version));
			if (versions.size !== 1)
				throw new Error(`Inconsistent Brave Dev versions: ${[...versions].join(', ')}`);

			return { version: installers[0].version, data: { installers } };
		},
		urls: ({ data: { installers } }) => installers.map((installer) => installer.url),
	}),
};
