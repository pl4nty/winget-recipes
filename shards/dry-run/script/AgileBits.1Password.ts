import { defineShard } from 'anthelion';

const entryName = 'AppxMetadata/AppxBundleManifest.xml';

export default defineShard(async () => {
	// The update service compares against the installed build; 0 always answers with the latest release
	const check = await fetch('https://app-updates.agilebits.com/check/3/10.0.22000/x86_64/OPW8/en/0/A1/N/msix');
	if (!check.ok) throw new Error(`1Password update check returned ${check.status}`);
	const { version: release } = (await check.json()) as { version?: string };
	if (!release || !/^\d+(?:\.\d+)+$/.test(release)) throw new Error('No version in the 1Password update check');
	const base = `https://c.1password.com/dist/1P/win8/1PasswordSetup-${release}`;

	// The package version is the bundle's four-part Identity Version. Its manifest is a small zip entry
	// near the end of the bundle, so read it from the central directory in the last 64 KiB.
	const tail = await fetch(`${base}.msixbundle`, { headers: { Range: 'bytes=-65536' } });
	const total = Number(tail.headers.get('content-range')?.split('/')[1]);
	if (tail.status !== 206 || !total) throw new Error(`Range request for the msixbundle returned ${tail.status}`);
	const bytes = new Uint8Array(await tail.arrayBuffer());
	const view = new DataView(bytes.buffer);
	const start = total - bytes.length;
	const name = new TextEncoder().encode(entryName);
	let entry: Uint8Array | undefined;
	for (let i = 0; i + 46 <= bytes.length && !entry; i++) {
		if (view.getUint32(i, true) !== 0x02014b50 || view.getUint16(i + 28, true) !== name.length) continue;
		if (!name.every((byte, j) => bytes[i + 46 + j] === byte)) continue;
		const size = view.getUint32(i + 20, true);
		const local = view.getUint32(i + 42, true) - start;
		const data = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
		entry = bytes.subarray(data, data + size);
		if (view.getUint16(i + 10, true) === 8)
			entry = new Uint8Array(await new Response(new Blob([entry]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
	}
	if (!entry) throw new Error(`No ${entryName} in the msixbundle tail`);
	const version = /<Identity\b[^>]*\bVersion="(\d+(?:\.\d+){3})"/i.exec(new TextDecoder().decode(entry))?.[1];
	if (!version?.startsWith(`${release}.`)) throw new Error(`Bundle version ${version} does not match ${release}`);

	return {
		version,
		urls: () => [`${base}.msixbundle`, `${base}.msi`],
		releaseNotes: { releaseNotesUrl: `https://releases.1password.com/windows/stable/#1password-for-windows-${release}` },
	};
});
