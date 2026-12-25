import { defineShard } from 'anthelion';

const page = 'https://help.laurel.ai/en/articles/15538858-windows-assistant-2-0-release-log';
const installer = (version: string, architecture: string) =>
	`https://download.laurel.ai/installer/windows/Launcher/Laurel.Launcher_${version}_${architecture}.msi`;

const available = async (url: string) => (await fetch(url, { method: 'HEAD' })).ok;

/** The highest candidate for which `exists` is true, checked a few at a time. */
async function highest(candidates: number[], exists: (candidate: number) => Promise<boolean>) {
	for (let end = candidates.length; end > 0; end -= 5) {
		const batch = candidates.slice(Math.max(end - 5, 0), end);
		const found = await Promise.all(batch.map(exists));
		if (found.includes(true)) return batch[found.lastIndexOf(true)];
	}
}

// The vendor's release log lags behind the download host (it links 1.0.0.21 while 1.0.0.30 is out), so probe the
// builds after the one it links. The host answers 403 for builds that do not exist.
export default defineShard(async () => {
	const html = await fetch(page).then((response) => response.text());
	const [, release, build] = /Laurel\.Launcher_(\d+\.\d+\.\d+)\.(\d+)_x64\.msi/.exec(html) ?? [];
	if (!release || !build) throw new Error('Laurel Launcher link not found');
	const candidates = Array.from({ length: 60 }, (_, i) => Number(build) + i);
	const latest = await highest(candidates, (candidate) => available(installer(`${release}.${candidate}`, 'x64')));
	if (latest === undefined) throw new Error('No Laurel Launcher installer found');
	const version = `${release}.${latest}`;

	return {
		version,
		urls: () => (['x64', 'arm64'] as const).map((architecture) => ({ url: installer(version, architecture), architecture })),
	};
});
