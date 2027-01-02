import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

export default defineShard(async () => {
	const feed = await fetch('https://download.outastory.com/windows/latest.json');
	if (!feed.ok) throw new Error(`latest.json returned ${feed.status}`);
	const { current } = (await feed.json()) as { current: { version: string; downloadUrl: string } };

	// The feed has three version parts, but winget-pkgs uses the four-part package version. The zip directory
	// at the end of the bundle lists packages named OutaStory.App_<version>_<architecture>.msix.
	const response = await fetch(current.downloadUrl, { headers: { Range: 'bytes=-65536' } });
	if (response.status !== 206) throw new Error(`${current.downloadUrl} returned ${response.status} for a range request`);
	const {
		groups: [version],
	} = match(await response.text(), /OutaStory\.App_(\d+(?:\.\d+){3})_x64\.msix/, 'No package version found in the bundle');
	if (!version.startsWith(`${current.version}.`)) throw new Error(`Bundle ${version} does not match feed ${current.version}`);

	return { version, urls: () => [current.downloadUrl] };
});
