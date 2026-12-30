import { latestUpstreamVersion } from './winget';

const exists = async (url: string) => {
	const response = await fetch(url, { method: 'HEAD' });
	return response.ok && !response.headers.get('content-type')?.startsWith('text/html');
};

// For vendors that publish no version anywhere but keep the version in the installer link, and answer
// with an error until that build exists. Start from the newest version already in winget-pkgs and
// walk forward through the next patch, minor and major builds. The first `fixed` parts never change.
export function nextVersion(
	id: string,
	installerUrls: (version: string) => string[],
	{
		fixed = 0,
		overrides,
	}: { fixed?: number; overrides?: { Architecture?: string; InstallerType?: string } } = {},
) {
	return defineShard({
		strategy: async () => {
			let version = await latestUpstreamVersion(id);

			for (;;) {
				const parts = version.split('.');
				const bump = (index: number, step: number) =>
					parts
						.map((part, i) => {
							const next = i < index ? part : `${i === index ? Number(part) + step : 0}`;
							return part.startsWith('0') ? next.padStart(part.length, '0') : next;
						})
						.join('.');
				const last = parts.length - 1;
				const candidates = [bump(last, 1), bump(last, 2)];
				for (let index = last - 1; index >= fixed; index--) candidates.push(bump(index, 1));

				let next: string | undefined;
				for (const candidate of candidates) {
					if (await exists(installerUrls(candidate)[0]!)) {
						next = candidate;
						break;
					}
				}
				if (!next) break;
				version = next;
			}

			return { version };
		},
		urls: ({ version }) =>
			installerUrls(version).map((url) => (overrides ? { url, overrides } : url)),
	});
}
