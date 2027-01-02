import { defineShard } from 'anthelion';

// AFAS lists only the newer major versions, but keeps every 6.x installer at a fixed URL, so take the last minor release in the series.
const installer = async (minor: number) => {
	const url = `https://profitdownload.afas.nl/download/PCC/PccSetup6.${String(minor).padStart(2, '0')}.exe`;
	const response = await fetch(url, { headers: { Range: 'bytes=0-0', 'Accept-Encoding': 'identity' } });
	await response.body?.cancel();
	// A missing installer answers 403.
	if (response.status === 403 || response.status === 404) return;
	if (!response.ok) throw new Error(`Unexpected status from ${url}: ${response.status}`);
	return { url, etag: response.headers.get('etag') };
};

export default defineShard(async () => {
	let latest = await installer(1);
	for (let minor = 2; latest; minor++) {
		const next = await installer(minor);
		if (!next) break;
		latest = next;
	}
	if (!latest?.etag) throw new Error('No Profit Communication Center 6 installer with an ETag found');
	const { url, etag } = latest;

	return {
		version: { source: 'product' },
		urls: () => [{ url, architecture: 'x64' }],
		state: etag,
	};
});
