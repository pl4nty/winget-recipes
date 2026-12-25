import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The update service only answers with a release newer than the version sent, and only for versions it knows.
const oldVersion = '6.3.2.1302';

export default defineShard(async () => {
	const { result } = (await fetch('https://agents.butler.veeam.com/json-rpc.php', {
		method: 'POST',
		body: JSON.stringify({ id: 1, method: 'CheckForUpdates', params: { ProductName: 'AgentWindows', Version: oldVersion } }),
	}).then((response) => response.json())) as { result: { status: string; data?: string } };
	if (result.status === 'NoUpdates' || !result.data) throw new Error(`No update after ${oldVersion}`);
	const xml = Buffer.from(result.data, 'base64').toString();
	const {
		groups: [version, url],
	} = match(xml, /<AgentWindows\b[^>]*releaseFileVersion="([^"]+)"[\s\S]*?<Url>([^<]+)\.exe<\/Url>/);
	// winget-pkgs uses the _wg build of the same release.
	return { version: version!, urls: () => [`${url}_wg.exe`] };
});
