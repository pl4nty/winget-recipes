import { inflateRawSync } from 'node:zlib';

import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// www.intel.com rejects automated requests, so read the data feed of Intel's Driver & Support Assistant,
// a zip whose software-configurations.json lists the current utility and its download URL.
const FEED = 'https://dsadata.intel.com/data/en';
const DOWNLOAD_ID = '12136';

type Configuration = { GroupId: string; Files: { Url: string }[] };

function readZipEntry(zip: Buffer, name: string) {
	const end = zip.lastIndexOf('PK\x05\x06', undefined, 'latin1');
	if (end < 0) throw new Error('Not a zip file');
	let offset = zip.readUInt32LE(end + 16);
	for (let i = zip.readUInt16LE(end + 10); i > 0; i--) {
		const nameEnd = offset + 46 + zip.readUInt16LE(offset + 28);
		if (zip.toString('utf8', offset + 46, nameEnd) === name) {
			const local = zip.readUInt32LE(offset + 42);
			const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
			const data = zip.subarray(start, start + zip.readUInt32LE(offset + 20));
			return (zip.readUInt16LE(offset + 10) === 0 ? data : inflateRawSync(data)).toString('utf8');
		}
		offset = nameEnd + zip.readUInt16LE(offset + 30) + zip.readUInt16LE(offset + 32);
	}
	throw new Error(`No ${name} in the zip file`);
}

export default defineShard(async () => {
	const response = await fetch(FEED);
	if (!response.ok) throw new Error(`${FEED} returned ${response.status}`);
	const json = readZipEntry(Buffer.from(await response.arrayBuffer()), 'software-configurations.json');
	const configurations = JSON.parse(json.replace(/^\uFEFF/, '')) as Configuration[];
	const url = configurations.find(({ GroupId }) => GroupId === DOWNLOAD_ID)?.Files[0]?.Url;
	const {
		captures: { base, version },
	} = match(
		url ?? '',
		/^(?<base>https:\/\/downloadmirror\.intel\.com\/\d+)\/Intel_Processor_Identification_Utility_v(?<version>\d+(?:\.\d+)+)\.exe$/,
		`Unexpected Processor Identification Utility download: ${url}`,
	);

	return {
		version,
		urls: () => [`${base}/Intel_Processor_Identification_Utility_v${version}.exe`],
		releaseNotes: { releaseNotesUrl: `${base}/release_notes_v${version}.html` },
	};
});
