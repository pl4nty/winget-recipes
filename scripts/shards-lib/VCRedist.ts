interface Channel {
	channelItems: { type: string; payloads?: { url: string }[] }[];
}

interface Catalog {
	packages: {
		id: string;
		version: string;
		chip?: string;
		payloads?: { fileName: string; url: string }[];
	}[];
}

/** Newest Visual C++ Redistributable in the stable Visual Studio channel. */
export async function latestVCRedist(chip: 'arm64' | 'x64' | 'x86') {
	const channel = (await (await fetch('https://aka.ms/vs/stable/channel')).json()) as Channel;
	const manifest = channel.channelItems.find((item) => item.type === 'Manifest')?.payloads?.[0];
	if (!manifest) throw new Error('No package catalog in the Visual Studio channel');

	const catalog = (await (await fetch(manifest.url)).json()) as Catalog;
	const redist = catalog.packages.find(
		(item) => item.id === 'Microsoft.VisualCpp.Redist.14.Latest' && item.chip === chip,
	);
	const payload = redist?.payloads?.find((file) => file.fileName === `VC_redist.${chip}.exe`);
	if (!redist || !payload) throw new Error(`No ${chip} redistributable in the catalog`);

	return { version: `${redist.version}.0`, data: { url: payload.url } };
}
