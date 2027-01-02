import { defineShard } from 'anthelion';

const directory = 'https://www.lancom-systems.com/fileadmin/download/LC-Trusted-Access-Client';
const installer = (release: number) => `${directory}/LC-Trusted-Access-Client-Win-${release}-Rel-x86-64.exe`;

const available = async (url: string) => (await fetch(url, { method: 'HEAD' })).ok;

/** The highest candidate for which `exists` is true, checked a few at a time. */
async function highest(candidates: number[], exists: (candidate: number) => Promise<boolean>) {
	for (let end = candidates.length; end > 0; end -= 5) {
		const batch = candidates.slice(Math.max(end - 5, 0), end);
		const found = await Promise.all(batch.map(exists));
		if (found.includes(true)) return batch[found.lastIndexOf(true)];
	}
}

// The download page lags behind the file server (it links 6.23 while 6.25 is out), so probe the releases after the one
// it links. File names have the release without dots (625); the full version is in the file.
export default defineShard(async () => {
	const html = await fetch('https://www.lancom-systems.com/downloads').then((response) => response.text());
	const listed = /LC-Trusted-Access-Client-Win-(\d+)-Rel-x86-64\.exe/.exec(html)?.[1];
	if (!listed) throw new Error('LANCOM Trusted Access Client link not found');
	const candidates = Array.from({ length: 100 }, (_, i) => Number(listed) + i);
	const release = await highest(candidates, (candidate) => available(installer(candidate)));
	if (release === undefined) throw new Error('No LANCOM Trusted Access Client installer found');
	const url = installer(release);

	return {
		version: { source: 'product' },
		urls: () => [url],
		releaseNotes: { releaseNotesUrl: `${directory}/RN_LTA-Client-Windows-${release}-Rel_EN.pdf` },
		state: url,
	};
});
