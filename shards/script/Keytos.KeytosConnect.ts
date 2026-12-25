import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

const base = 'https://download.keytos.io/keytos-connect/main/Windows/KeytosConnect';

// The vendor publishes no version list, so the version comes from the property table at the end of the latest MSI.
// The same build is also published under versioned file names.
export default defineShard(async () => {
	const response = await fetch(`${base}.msi`, { headers: { Range: 'bytes=-1048576' } });
	if (response.status !== 206) throw new Error(`No partial content from ${base}.msi: ${response.status}`);
	const {
		captures: { version },
	} = match(
		new TextDecoder('latin1').decode(await response.arrayBuffer()),
		/ProductVersion(?<version>\d+\.\d+\.\d+)(?:\.\d+)?UpgradeCode/,
		'No ProductVersion in the MSI',
	);

	return { version, urls: () => [`${base}-${version}.msi`, `${base}-arm64-${version}.msi`] };
});
