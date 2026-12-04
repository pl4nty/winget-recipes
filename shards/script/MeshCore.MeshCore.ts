import { defineShard } from 'anthelion';
import { compareVersions } from 'anthelion/helpers';

// Upstream keeps the leading "v" in PackageVersion (v1.43.0), which JSON shards
// always strip, so the newest release folder is read from the file index as is.
export default defineShard(async () => {
	const index = await fetch('https://files.liamcottle.net/MeshCore/').then((response) => response.text());
	const version = [...index.matchAll(/href="\.\/v(\d+(?:\.\d+)+)\/"/g)]
		.map(([, version]) => version!)
		.sort(compareVersions)
		.at(-1);
	if (!version) throw new Error('No MeshCore release folder found');

	return {
		version: `v${version}`,
		urls: () => [`https://files.liamcottle.net/MeshCore/v${version}/MeshCore-v${version}-windows-x64.zip`],
	};
});
