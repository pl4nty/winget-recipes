import { defineShard } from 'anthelion';

const url = 'https://desktop.backyard.ai/download/win32';

export default defineShard(async () => {
	// The vendor link redirects to a signed URL that expires, so only the version is read from it
	const { headers, status } = await fetch(url, { redirect: 'manual' });
	const version = /Backyard\.AI-Setup-(\d+(?:\.\d+)+)\.exe/.exec(headers.get('location') ?? '')?.[1];
	if (!version) throw new Error(`No versioned Backyard AI installer behind ${url} (${status})`);

	return {
		version,
		urls: () => [url],
	};
});
